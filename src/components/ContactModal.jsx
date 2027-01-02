import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Check, Copy, Mail, Send } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { heroData } from "../data/profile";
import { sendContactMessage } from "../lib/contact.functions";

const MAX_NAME = 100;
const MAX_SUBJECT = 150;
const MAX_MESSAGE = 5000;

function formatFriendlyError(err) {
  if (!(err instanceof Error) || !err.message) {
    return "Something went wrong. Please try again.";
  }
  const msg = err.message.trim();
  if (msg.startsWith("[")) {
    try {
      const parsed = JSON.parse(msg);
      if (Array.isArray(parsed) && parsed[0]?.message) {
        return parsed[0].message;
      }
    } catch {
      // fall through
    }
  }
  return msg;
}

export default function ContactModal({ open, onOpenChange }) {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errorMsg, setErrorMsg] = useState("");
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const sendMessage = useServerFn(sendContactMessage);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errorMsg) setErrorMsg("");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(heroData.email);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Could not copy email");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setErrorMsg("Please fill in your name, email, and message.");
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
    if (!emailOk) {
      setErrorMsg("Please enter a valid email address.");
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
      toast.success("Message sent!", {
        description: "Thanks for reaching out — I'll get back to you soon.",
      });
      setForm({ name: "", email: "", subject: "", message: "" });
      onOpenChange(false);
    } catch (err) {
      setErrorMsg(formatFriendlyError(err));
    } finally {
      setSending(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="dark-scrollbar max-h-[90dvh] w-[calc(100%-1.5rem)] overflow-y-auto border-white/10 bg-zinc-900 p-4 text-zinc-100 sm:p-6 sm:rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-zinc-50">Get in touch</DialogTitle>
          <DialogDescription className="text-zinc-400">
            Send a message directly or reach out via email.
          </DialogDescription>
        </DialogHeader>

        <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-zinc-950/70 px-3.5 py-2.5">
          <a
            href={`mailto:${heroData.email}`}
            className="inline-flex min-w-0 items-center gap-2 text-sm text-indigo-300 transition-colors hover:text-indigo-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
          >
            <Mail className="h-4 w-4 shrink-0" />
            <span className="truncate">{heroData.email}</span>
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-300 transition-colors hover:border-indigo-400/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-zinc-300">
                Name *
              </label>
              <input
                id="contact-name"
                name="name"
                maxLength={MAX_NAME}
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full rounded-xl border border-white/10 bg-zinc-950/70 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 transition-colors focus:border-indigo-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-zinc-300">
                Email *
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                maxLength={255}
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-white/10 bg-zinc-950/70 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 transition-colors focus:border-indigo-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-zinc-300">
              Subject
            </label>
            <input
              id="contact-subject"
              name="subject"
              maxLength={MAX_SUBJECT}
              value={form.subject}
              onChange={handleChange}
              placeholder="Role, collaboration, or hello..."
              className="w-full rounded-xl border border-white/10 bg-zinc-950/70 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 transition-colors focus:border-indigo-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="contact-message" className="text-xs font-medium text-zinc-300">
                Message *
              </label>
              <span className="font-mono text-[11px] text-zinc-500">
                {form.message.length}/{MAX_MESSAGE}
              </span>
            </div>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              maxLength={MAX_MESSAGE}
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about the opportunity or project..."
              className="w-full resize-y rounded-xl border border-white/10 bg-zinc-950/70 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 transition-colors focus:border-indigo-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            />
          </div>

          {errorMsg ? (
            <p
              role="alert"
              className="rounded-xl border border-red-400/25 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300"
            >
              {errorMsg}
            </p>
          ) : null}

          <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-transparent px-4 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={sending}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send className="h-3.5 w-3.5" />
              {sending ? "Sending..." : "Send Message"}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
