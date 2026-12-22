const sanitizeText = (value) =>
  String(value ?? "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, 1000);

export default function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const name = sanitizeText(req.body?.name);
  const phone = sanitizeText(req.body?.phone);
  const email = sanitizeText(req.body?.email);
  const solution = sanitizeText(req.body?.solution || "General");
  const message = sanitizeText(req.body?.message);

  if (!name || !phone || !email || !message) {
    return res.status(400).json({ error: "All required fields must be provided." });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: "Please provide a valid email address." });
  }

  console.info(`[Vercel Inquiry] name="${name}" solution="${solution}" email="${email}"`);

  return res.status(200).json({
    ok: true,
    message: "Thank you! Your inquiry has been received by our team.",
  });
}
