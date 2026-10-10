import { useState } from "react";

// ============================================================
// Contact form is wired to FormSubmit (https://formsubmit.co)
//
// IMPORTANT — one-time activation:
// 1. After deploying, submit the form once with any test message.
// 2. FormSubmit will email kurmasiddartha0401@gmail.com asking you
//    to confirm the endpoint. Click the confirmation link.
// 3. From then on, every submission lands in your inbox.
//
// No API keys, no backend, no signup required.
// ============================================================
const CONTACT_EMAIL = "kurmasiddartha0401@gmail.com";
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState({ type: "", msg: "" });
  const [sending, setSending] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", msg: "" });

    // Validation
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: "error", msg: "Please fill in name, email, and message." });
      return;
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    if (!emailOk) {
      setStatus({ type: "error", msg: "Please enter a valid email address." });
      return;
    }

    setSending(true);
    try {
      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject || `New portfolio message from ${form.name}`,
          message: form.message,
          _subject: form.subject || `Portfolio contact — ${form.name}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === "false") {
        throw new Error(data.message || "Send failed");
      }
      setStatus({
        type: "success",
        msg: "Delivered — FormSubmit accepted your message and queued it for delivery. Check your Gmail inbox (and spam folder) for the confirmation/receipt within the next few minutes.",
      });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      const real =
        err instanceof Error && err.message && err.message !== "Send failed"
          ? err.message
          : "Something went wrong. Please try again.";
      setStatus({ type: "error", msg: real });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact">
      <div className="container">
        <h2 className="section-title">Get In <span className="grad">Touch</span></h2>
        <p className="section-sub">Let's build something meaningful together</p>

        <div className="contact-grid">
          <div className="contact-info reveal">
            <h3>Let's connect and build something meaningful.</h3>
            <p>
              Whether you have an opportunity, an idea, or just want to say hi —
              my inbox is always open.
            </p>
            <ul className="contact-list">
              <li>
                <span className="ic">@</span>
                <a href="mailto:kurmasiddartha0401@gmail.com">kurmasiddartha0401@gmail.com</a>
              </li>
              <li>
                <span className="ic">☎</span>
                <a href="tel:+919666818028">+91-9666818028</a>
              </li>
              <li>
                <span className="ic">GH</span>
                <a href="https://github.com/kurmasiddartha" target="_blank" rel="noreferrer">github.com/kurmasiddartha</a>
              </li>
              <li>
                <span className="ic">in</span>
                <a href="https://www.linkedin.com/in/kurma-siddartha-4a8932313/" target="_blank" rel="noreferrer">linkedin.com/in/kurma-siddartha</a>
              </li>
              <li>
                <span className="ic">LC</span>
                <a href="https://leetcode.com/u/kurmasiddartha416/" target="_blank" rel="noreferrer">leetcode.com/u/kurmasiddartha416</a>
              </li>
            </ul>
          </div>

          <form className="contact-form reveal" onSubmit={handleSubmit} noValidate>
            <div>
              <label htmlFor="name">Name</label>
              <input id="name" name="name" value={form.name} onChange={onChange} placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" value={form.email} onChange={onChange} placeholder="you@example.com" />
            </div>
            <div>
              <label htmlFor="subject">Subject</label>
              <input id="subject" name="subject" value={form.subject} onChange={onChange} placeholder="What's this about?" />
            </div>
            <div>
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" value={form.message} onChange={onChange} placeholder="Tell me a bit more..." />
            </div>
            {status.type === "success" && (
              <div className="form-status success delivery-status">
                <div className="delivery-title">Message delivered successfully</div>
                <div className="delivery-body">
                  FormSubmit accepted your message and queued it for delivery.
                </div>
                <div className="delivery-instruction">
                  <span className="delivery-icon">✉</span>
                  <span>
                    Please check your <strong>Gmail inbox</strong> — and the <strong>Spam</strong> folder too — for the delivery confirmation within the next few minutes.
                  </span>
                </div>
              </div>
            )}
            {status.type === "error" && (
              <div className={`form-status ${status.type}`}>{status.msg}</div>
            )}
            <button type="submit" className="btn btn-primary" disabled={sending}>
              {sending ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}