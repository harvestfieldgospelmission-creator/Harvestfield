interface Env { PAYSTACK_SECRET_KEY: string }
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  if (!env.PAYSTACK_SECRET_KEY) return json({ message: "Payment verification is temporarily unavailable." }, 503);
  let body: { reference?: unknown };
  try { body = await request.json() as { reference?: unknown }; } catch { return json({ message: "Invalid verification request." }, 400); }
  const reference = typeof body.reference === "string" ? body.reference.trim() : "";
  if (!/^hf_[a-f0-9]{32}$/.test(reference)) return json({ message: "Invalid payment reference." }, 400);

  let response: Response;
  try {
    response = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
      headers: { Authorization: `Bearer ${env.PAYSTACK_SECRET_KEY}` }
    });
  } catch {
    return json({ verified: false, status: "unknown", message: "We could not connect to Paystack to verify your payment. Please try again shortly." }, 502);
  }

  let result: { status?: boolean; data?: { status?: string; reference?: string; amount?: number; currency?: string; paid_at?: string | null; channel?: string; customer?: { email?: string }; metadata?: { donor_name?: string } } };
  try { result = await response.json() as typeof result; }
  catch { return json({ verified: false, status: "unknown", message: "Paystack returned an empty or invalid verification response. Please keep your receipt and try again." }, 502); }

  const payment = result.data;
  if (!response.ok || !result.status || !payment || payment.reference !== reference) {
    return json({ verified: false, status: "unknown", message: "We could not confirm this transaction with Paystack yet. Please try again shortly." }, 502);
  }

  if (payment.status === "failed" || payment.status === "reversed" || payment.status === "abandoned") {
    return json({ verified: false, status: "failed", message: payment.status === "reversed"
      ? "Paystack reports that this transaction was reversed. If you need help, contact our team with the reference below."
      : payment.status === "abandoned"
        ? "This payment was not completed at checkout. You can return to the giving page and try again."
        : "Paystack reports that this payment was not completed. You can return to the giving page and try again." });
  }

  if (payment.status !== "success") {
    return json({ verified: false, status: "pending", message: "Paystack has not marked this transaction as successful yet. Please wait a moment and check again." });
  }

  if (payment.currency !== "NGN" || !Number.isInteger(payment.amount) || payment.amount! < 10000) {
    return json({ verified: false, status: "unknown", message: "The transaction details could not be validated. Please contact our team with your payment reference." }, 502);
  }

  return json({
    verified: true,
    status: "success",
    amount: payment.amount! / 100,
    currency: "NGN",
    donorName: payment.metadata?.donor_name || "",
    email: payment.customer?.email || "",
    paidAt: typeof payment.paid_at === "string" ? payment.paid_at : null,
    channel: typeof payment.channel === "string" ? payment.channel : null,
    reference,
  });
};
