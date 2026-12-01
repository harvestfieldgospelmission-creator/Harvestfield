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
    return json({ verified: false, message: "We could not connect to Paystack to verify your payment. Please try again shortly." }, 502);
  }
  let result: { status?: boolean; data?: { status?: string; reference?: string; amount?: number; currency?: string; customer?: { email?: string }; metadata?: { donor_name?: string } } };
  try { result = await response.json() as typeof result; }
  catch { return json({ verified: false, message: "Paystack returned an empty or invalid verification response. Please keep your receipt and try again." }, 502); }
  const payment = result.data;
  if (!response.ok || !result.status || !payment || payment.reference !== reference || payment.status !== "success" || payment.currency !== "NGN" || !Number.isInteger(payment.amount) || payment.amount! < 10000) {
    return json({ verified: false, message: "We could not confirm this payment. If your account was debited, please contact the mission with your payment reference." }, 402);
  }
  return json({ verified: true, amount: payment.amount! / 100, currency: "NGN", donorName: payment.metadata?.donor_name || "", email: payment.customer?.email || "" });
};
