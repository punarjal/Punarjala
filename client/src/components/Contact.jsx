import { useState } from "react";
import { COMPANY_INFO, WATER_SOLUTIONS } from "../data/punarjalaData";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    solution: WATER_SOLUTIONS[0].title,
    message: "",
  });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      solution: form.solution,
      message: form.message.trim(),
    };

    if (!trimmed.name || !trimmed.phone || !trimmed.email || !trimmed.message) {
      setStatus({ type: "error", text: "Please fill in all required fields before sending." });
      return;
    }

    setSubmitting(true);
    setStatus({ type: "", text: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(trimmed),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Unable to submit inquiry.");
      }

      setStatus({
        type: "success",
        text: data.message || "Thank you! Your inquiry has been received.",
      });
      setForm({
        name: "",
        phone: "",
        email: "",
        solution: WATER_SOLUTIONS[0].title,
        message: "",
      });
    } catch {
      const subject = encodeURIComponent(`Website Inquiry: ${trimmed.solution} — ${trimmed.name}`);
      const body = encodeURIComponent(
        `Name: ${trimmed.name}\nPhone: ${trimmed.phone}\nEmail: ${trimmed.email}\nArea of Interest: ${trimmed.solution}\n\nProject Details:\n${trimmed.message}`
      );
      setStatus({
        type: "success",
        text: `Opening your email client to send your inquiry to ${COMPANY_INFO.email}.`,
      });
      window.location.href = `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info reveal">
            <span className="section-eyebrow">Connect With Us</span>
            <h2 className="section-title">Start a Conversation on Water &amp; Sustainability</h2>
            <p>
              Whether you need a water audit, lake rejuvenation plan, rainwater harvesting system,
              or a Detailed Project Report (DPR), our team in Bengaluru is ready to collaborate.
            </p>

            <div className="contact-details">
              <div className="contact-detail-item">
                <div className="detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <strong>Office Address</strong>
                  <p>
                    {COMPANY_INFO.name}
                    <br />
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <strong>Phone</strong>
                  <p>
                    <a href={`tel:${COMPANY_INFO.phones[0].raw}`}>{COMPANY_INFO.phones[0].display}</a> /{" "}
                    <a href={`tel:${COMPANY_INFO.phones[1].raw}`}>{COMPANY_INFO.phones[1].display}</a>
                  </p>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="M22 7l-10 7L2 7" />
                  </svg>
                </div>
                <div>
                  <strong>Email &amp; Web</strong>
                  <p>
                    <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a> &bull;{" "}
                    <span>{COMPANY_INFO.domain}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form reveal" onSubmit={handleSubmit} noValidate>
            <h3>Request a Consultation</h3>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 98XXX XXXXX"
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@organization.com"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="solution">Area of Interest</label>
              <select id="solution" name="solution" value={form.solution} onChange={handleChange}>
                {WATER_SOLUTIONS.map((sol) => (
                  <option key={sol.id} value={sol.title}>
                    {sol.title}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="message">Project Details</label>
              <textarea
                id="message"
                name="message"
                rows="4"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us about your site, water goals, or requirements..."
                required
              />
            </div>
            <button type="submit" className="btn btn-primary btn-full" disabled={submitting}>
              {submitting ? "Sending..." : "Send Inquiry"}
            </button>
            <p className={`form-status ${status.type}`} role="status" aria-live="polite">
              {status.text}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
