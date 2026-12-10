// Vercel serverless function — sends the contact form via Resend.
// Requires RESEND_API_KEY set as an environment variable in the Vercel project.
//
// Until wavegrouphq.com is a verified sending domain in Resend, emails send
// from Resend's shared test address (onboarding@resend.dev) with the visitor's
// email set as reply-to — replying still reaches them fine. Once the domain is
// verified, change FROM_ADDRESS below to something like
// "Wave Group Website <inquiries@wavegrouphq.com>".

const FROM_ADDRESS = "Wave Group Website <onboarding@resend.dev>";
const TO_ADDRESS = "inquiries@wavegrouphq.com";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body = req.body || {};

  // Hidden field that real visitors never fill in. Bots do. Pretend it worked.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return res.status(200).json({ success: true });
  }

  // Best-effort rate limit per IP. It resets when the function instance restarts,
  // so it slows floods down without being a hard guarantee.
  const ip = String((req.headers["x-forwarded-for"] || "").split(",")[0] || req.socket?.remoteAddress || "unknown").trim();
  const now = Date.now();
  globalThis.__contactHits = globalThis.__contactHits || new Map();
  const recent = (globalThis.__contactHits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= 5) {
    return res.status(429).json({ error: "Too many messages from this connection. Please try again in a few minutes." });
  }
  recent.push(now);
  globalThis.__contactHits.set(ip, recent);

  if (typeof body.name !== "string" || typeof body.email !== "string" || typeof body.message !== "string") {
    return res.status(400).json({ error: "Name, email, and message are all required." });
  }
  // Strip line breaks from single-line fields so they can't be used to inject headers.
  const name = body.name.replace(/[\r\n]+/g, " ").trim();
  const email = body.email.replace(/[\r\n\s]+/g, "").trim();
  const message = body.message.trim();

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email, and message are all required." });
  }
  if (name.length > 100 || email.length > 254 || message.length > 5000) {
    return res.status(400).json({ error: "That message is too long. Please shorten it and try again." });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return res.status(400).json({ error: "That email address doesn't look valid." });
  }

  if (!process.env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY is not set in the environment.");
    return res.status(500).json({ error: "Email service isn't configured yet." });
  }

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM_ADDRESS,
        to: [TO_ADDRESS],
        reply_to: email,
        subject: `Website inquiry from ${name}`,
        text: `${message}\n\n—\n${name}\n${email}`,
      }),
    });

    if (!resendResponse.ok) {
      const details = await resendResponse.text();
      console.error("Resend API error:", resendResponse.status, details);
      return res.status(502).json({ error: "The email failed to send. Please try again." });
    }

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return res.status(500).json({ error: "Something went wrong. Please try again." });
  }
}
