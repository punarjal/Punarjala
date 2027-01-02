import nodemailer from "nodemailer";

const sanitizeText = (value) =>
  String(value ?? "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, 1000);

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export async function sendContactEmail({ name, phone, email, solution, message }) {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.CONTACT_TO_EMAIL || "punarjalallp@gmail.com";

  if (!host || !user || !pass) {
    const err = new Error("SMTP credentials are not configured.");
    err.code = "SMTP_NOT_CONFIGURED";
    throw err;
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `"Punarjala Website" <${user}>`,
    to,
    replyTo: email,
    subject: `Website Inquiry: ${solution} — ${name}`,
    text: [
      `New inquiry from punarjala.com`,
      ``,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Area of Interest: ${solution}`,
      ``,
      `Project Details:`,
      message,
    ].join("\n"),
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #182338;">
        <h2 style="color: #162e7a; margin-bottom: 12px;">New Inquiry from Punarjala Website</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Area of Interest:</strong> ${escapeHtml(solution)}</p>
        <hr style="border: none; border-top: 1px solid #d0e7fb; margin: 16px 0;" />
        <p><strong>Project Details:</strong></p>
        <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
      </div>
    `,
  });
}

export default async function handler(req, res) {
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

  try {
    await sendContactEmail({ name, phone, email, solution, message });
    return res.status(200).json({
      ok: true,
      message: "Thank you! Your inquiry has been sent to our team.",
    });
  } catch (err) {
    console.error("[SMTP Error]", err.message);
    return res.status(503).json({
      error: "Email service is unavailable right now. Please use your email client.",
    });
  }
}
