// Cloudflare Pages Function: PAYSTACK_SECRET_KEY is read at runtime from the Production secret binding.
interface Env { PAYSTACK_SECRET_KEY: string }
interface PaymentRequest { amount?: unknown; email?: unknown; name?: unknown }
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  if (!env.PAYSTACK_SECRET_KEY) return json({ message: "Online giving is being prepared. Please use the bank transfer option for now." }, 503);
  let body: PaymentRequest;
  try { body = await request.json() as PaymentRequest; } catch { return json({ message: "Please check the details and try again." }, 400); }
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const name = typeof body.name === "string" ? body.name.trim().slice(0, 100) : "";
  const amount = typeof body.amount === "number" ? body.amount : Number(body.amount);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ message: "Please enter a valid email address." }, 400);
  if (!Number.isFinite(amount) || amount < 100 || amount > 5000000 || Math.round(amount * 100) !== amount * 100) {
    return json({ message: "Enter an amount between ₦100 and ₦5,000,000 (up to two decimal places)." }, 400);
  }
  const origin = new URL(request.url).origin;
  const reference = `hf_${crypto.randomUUID().replace(/-/g, "")}`;
  let response: Response;
  try {
    response = await fetch("https://api.paystack.co/transaction/initialize", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.PAYSTACK_SECRET_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        email, amount: Math.round(amount * 100), currency: "NGN", reference,
        callback_url: `${origin}/thank-you`,
        metadata: { donor_name: name, purpose: "Donation to Harvest Field Gospel Mission International", cancel_action: `${origin}/partner` }
      })
    });
  } catch {
    return json({ message: "We could not connect to Paystack. Please check your connection and try again." }, 502);
  }
  let result: { status?: boolean; message?: string; data?: { authorization_url?: string; reference?: string } };
  try { result = await response.json() as typeof result; }
  catch { return json({ message: "Paystack returned an empty or invalid response. Please try again shortly." }, 502); }
  if (!response.ok || !result.status || !result.data?.authorization_url || result.data.reference !== reference) {
    return json({ message: "We could not start your payment. Please try again or use bank transfer." }, 502);
  }
  return json({ authorization_url: result.data.authorization_url });
};
