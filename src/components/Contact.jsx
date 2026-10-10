import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { sendContactMessage } from "../lib/contact.functions";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState({ type: "", msg: "" });
  const [sending, setSending] = useState(false);
  const sendMessage = useServerFn(sendContactMessage);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", msg: "" });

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
      await sendMessage({
        data: {
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        },
      });
      setStatus({
        type: "success",
        msg: "Resend accepted your message for delivery. Check your Gmail inbox and spam folder. You can reply directly to the email to contact the sender.",
      });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      const real = err instanceof Error ? err.message : "Something went wrong. Please try again.";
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
                <div className="delivery-title">Message accepted for delivery</div>
                <div className="delivery-body">
                  Resend accepted your message for delivery.
                </div>
                <div className="delivery-instruction">
                  <span className="delivery-icon">✉</span>
                  <span>
                    Please check your <strong>Gmail inbox</strong> and <strong>Spam</strong> folder. Reply to the message to contact the sender.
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