import { useState } from "react";

// ============================================================
// EmailJS Integration
// Replace the placeholders below with your own EmailJS credentials.
// 1. npm install @emailjs/browser
// 2. import emailjs from "@emailjs/browser"
// 3. Uncomment the emailjs.send() block in handleSubmit.
// ============================================================
const SERVICE_ID  = "YOUR_SERVICE_ID";
const TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const PUBLIC_KEY  = "YOUR_PUBLIC_KEY";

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
      // ====== EmailJS send (uncomment after installing @emailjs/browser) ======
      // await emailjs.send(SERVICE_ID, TEMPLATE_ID, form, PUBLIC_KEY);
      await new Promise((r) => setTimeout(r, 700)); // simulated send
      setStatus({ type: "success", msg: "Message sent! I'll get back to you soon." });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus({ type: "error", msg: "Something went wrong. Please try again." });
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
                <a href="#" target="_blank" rel="noreferrer">github.com/your-username</a>
              </li>
              <li>
                <span className="ic">in</span>
                <a href="#" target="_blank" rel="noreferrer">linkedin.com/in/your-username</a>
              </li>
              <li>
                <span className="ic">LC</span>
                <a href="#" target="_blank" rel="noreferrer">leetcode.com/your-username</a>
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
            {status.msg && <div className={`form-status ${status.type}`}>{status.msg}</div>}
            <button type="submit" className="btn btn-primary" disabled={sending}>
              {sending ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}