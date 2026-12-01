// Vercel serverless function: POST /api/book
// Emails each booking request to the owner using Resend (https://resend.com).
//
// Environment variables (set in Vercel > Project > Settings > Environment Variables):
//   RESEND_API_KEY   required, your Resend API key
//   BOOKING_TO       required, where booking emails go (comma-separate for more than one)
//   BOOKING_FROM     optional, e.g. "Clean Culture <bookings@yourdomain.com>"
//                    (defaults to Resend's test sender, which only delivers to your own Resend account email)

const { configured } = require("./_lib/db");
const { saveWebsiteBooking, isDayOpen } = require("./_lib/crm");

const SERVICES = {
  "car-detail": { name: "Exterior car detailing" },
  "car-interior": { name: "Interior car detailing", flat: 80 },
  "car-full": { name: "Full detail, inside & out", flat: 150 },
  driveway: { name: "Sidewalk & driveway washing", min: 80, max: 200 },
  fence: { name: "Fence pressure washing", min: 70, max: 120 },
  "trash-bin": { name: "Trash bin cleaning", unit: 20 }
};
const VEHICLES = {
  sedan: { label: "Sedan, coupe or hatchback", price: 70 },
  suv: { label: "SUV, truck, van or 3-row", price: 90 }
};
const WINDOWS = ["No preference", "Morning", "Afternoon", "Evening"];

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clean = (v, max) => String(v == null ? "" : v).replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max);

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "method_not_allowed" });
  }

  let b = req.body;
  if (typeof b === "string") {
    try { b = JSON.parse(b); } catch (e) { b = null; }
  }
  if (!b || typeof b !== "object") return res.status(400).json({ ok: false, error: "bad_request" });

  // Honeypot: real people never fill this in. Pretend success so bots move on.
  if (clean(b.website, 50)) return res.status(200).json({ ok: true });

  const service = clean(b.service, 20);
  const svc = SERVICES[service];
  if (!svc) return res.status(400).json({ ok: false, error: "invalid_service" });

  const d = {
    service,
    vehicle: clean(b.vehicle, 10),
    bins: Math.min(20, Math.max(1, parseInt(b.bins, 10) || 1)),
    sizeNote: clean(b.sizeNote, 120),
    date: clean(b.date, 10),
    window: WINDOWS.includes(b.window) ? b.window : "No preference",
    address: clean(b.address, 160),
    city: clean(b.city, 80),
    zip: clean(b.zip, 12),
    name: clean(b.name, 80),
    phone: clean(b.phone, 24),
    email: clean(b.email, 120),
    notes: clean(b.notes, 600)
  };

  const phoneDigits = d.phone.replace(/\D/g, "");
  const okDate = /^\d{4}-\d{2}-\d{2}$/.test(d.date);
  const okEmail = !d.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email);
  if (!d.name || !d.address || !d.city || !okDate || phoneDigits.length < 10 || !okEmail) {
    return res.status(400).json({ ok: false, error: "invalid_fields" });
  }

  // Only days the owner has open (weekends by default) can be booked.
  if (!(await isDayOpen(d.date))) {
    return res.status(400).json({ ok: false, error: "day_unavailable" });
  }

  // Price is worked out here, never trusted from the browser.
  let detail = "";
  let price = "";
  if (service === "car-detail") {
    const v = VEHICLES[d.vehicle];
    if (!v) return res.status(400).json({ ok: false, error: "invalid_vehicle" });
    detail = v.label;
    price = "$" + v.price;
  } else if (svc.flat) {
    detail = d.sizeNote || "Vehicle not given";
    price = "$" + svc.flat;
  } else if (service === "trash-bin") {
    detail = d.bins + " bin" + (d.bins === 1 ? "" : "s");
    price = "$" + d.bins * svc.unit + " ($" + svc.unit + " per bin)";
  } else {
    detail = d.sizeNote || "Size not given";
    price = "$" + svc.min + " to $" + svc.max + " (confirm on site)";
  }

  // 1) Save to the CRM (customer + job). 2) Email the owner. Success if at least one of them worked.
  let saved = false;
  if (configured()) {
    try {
      await saveWebsiteBooking({
        name: d.name, phone: d.phone, email: d.email, address: d.address, city: d.city, zip: d.zip,
        service, details: detail, quote: price, date: d.date, window: d.window, notes: d.notes
      });
      saved = true;
    } catch (err) {
      console.error("book: could not save to the CRM", err);
    }
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.BOOKING_TO;
  const emailReady = !!(apiKey && to);
  if (!saved && !emailReady) {
    console.error("book: neither the database nor email is set up");
    return res.status(500).json({ ok: false, error: "not_configured" });
  }

  let emailed = false;
  if (emailReady) {
    const from = process.env.BOOKING_FROM || "Clean Culture <onboarding@resend.dev>";
    const addr = d.address + ", " + d.city + (d.zip ? " " + d.zip : "");
    const rows = [
      ["Service", svc.name],
      ["Details", detail],
      ["Price", price],
      ["Date", d.date],
      ["Time", d.window],
      ["Address", addr],
      ["Name", d.name],
      ["Phone", d.phone],
      ["Email", d.email || "(not given)"],
      ["Notes", d.notes || "(none)"]
    ];
    const text = rows.map((r) => r[0] + ": " + r[1]).join("\n");
    const html =
      '<div style="font-family:Arial,sans-serif;font-size:15px;color:#111">' +
      '<h2 style="margin:0 0 12px">New booking request</h2>' +
      '<table cellpadding="6" style="border-collapse:collapse">' +
      rows.map((r) => '<tr><td style="color:#555;vertical-align:top">' + esc(r[0]) + '</td><td><strong>' + esc(r[1]) + "</strong></td></tr>").join("") +
      "</table></div>";
    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to: to.split(",").map((x) => x.trim()).filter(Boolean),
          reply_to: d.email || undefined,
          subject: "New booking: " + svc.name + " on " + d.date + " (" + d.name + ")",
          text,
          html
        })
      });
      if (r.ok) emailed = true;
      else console.error("book: Resend error", r.status, await r.text());
    } catch (err) {
      console.error("book: email request failed", err);
    }
  }

  if (!saved && !emailed) return res.status(502).json({ ok: false, error: "send_failed" });
  return res.status(200).json({ ok: true });
};
