export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const name = String(body?.name ?? "").trim().slice(0, 100);
  const digits = String(body?.phone ?? "").replace(/\D/g, "");

  if (!name || digits.length < 10 || digits.length > 15) {
    return Response.json({ error: "Valid name and phone required" }, { status: 400 });
  }
  if (body?.smsConsent !== true) {
    return Response.json({ error: "SMS consent required" }, { status: 400 });
  }

  // shortcut: consent record only goes to server logs (Vercel logs); upgrade to a DB/CRM or Dialpad contact sync for durable opt-in proof.
  console.log(
    "SMS_OPT_IN",
    JSON.stringify({ name, phone: digits, consentAt: new Date().toISOString() })
  );

  return Response.json({ ok: true });
}
