"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  Github,
  Linkedin,
  Youtube,
  Mail,
  Twitter,
  Code2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MapPin,
  Clock,
  Copy,
  Sparkles,
  Check,
} from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import MagneticButton from "./MagneticButton";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";
import { playClickSound } from "@/lib/audio";

const socials = [
  { icon: Github, href: "https://github.com/TrikamDevasi", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/trikam-devasi/", label: "LinkedIn" },
  { icon: Twitter, href: "https://x.com/TrikamDevasi16", label: "X (Twitter)" },
  { icon: Code2, href: "https://leetcode.com/u/TrikamDevasi/", label: "LeetCode" },
  { icon: Youtube, href: "https://youtube.com/@trikamdevasi16?si=erOHjEcrcvh1mS6Z", label: "YouTube" },
  { icon: Mail, href: "mailto:trikam.devasi.cg@gmail.com", label: "Email" },
];

const PRESETS = [
  {
    label: "💼 Internship Offer",
    text: "Hi Trikam, I came across your portfolio and would like to discuss a Software Engineering internship opportunity with our engineering team.",
  },
  {
    label: "🚀 Project Collab",
    text: "Hi Trikam, I was impressed by SkillSense AI and Game Hub. I would love to collaborate on a full-stack web project.",
  },
  {
    label: "☕ Quick Tech Chat",
    text: "Hi Trikam, love your work in React, WebSockets, and real-time systems! Would love to connect for a quick tech chat.",
  },
];

type Status = "idle" | "loading" | "success" | "error";

const ContactSection = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "", website: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);
  const lastSubmitRef = useRef<number>(0);

  const handleCopyEmail = () => {
    playClickSound(1100, 0.04);
    navigator.clipboard.writeText("trikam.devasi.cg@gmail.com");
    setCopied(true);
    toast.success("Email copied to clipboard!", {
      description: "trikam.devasi.cg@gmail.com",
    });
    setTimeout(() => setCopied(false), 2500);
  };

  const handleApplyPreset = (presetText: string) => {
    playClickSound(950, 0.03);
    setForm((prev) => ({
      ...prev,
      message: presetText,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Honeypot spam guard
    if (form.website.trim().length > 0) return;
    if (form.name.trim().length < 2) {
      toast.error("Please enter your name (at least 2 characters).");
      return;
    }
    if (form.message.trim().length < 10) {
      toast.error("Please enter a message of at least 10 characters.");
      return;
    }

    // Client-side rate limit (15s cooldown)
    const now = Date.now();
    if (now - lastSubmitRef.current < 15000) {
      toast.error("Please wait 15 seconds before sending another transmission.");
      return;
    }

    playClickSound(1000, 0.04);
    setStatus("loading");

    try {
      // Server-side validation & IP rate-limit check via Next.js Route Handler
      const apiRes = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject || "Portfolio Inquiry",
          message: form.message,
          website: form.website,
        }),
      });

      if (!apiRes.ok) {
        const errData = await apiRes.json().catch(() => ({}));
        throw new Error(errData.message || errData.error || "Validation failed.");
      }

      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "";
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "";
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "";

      if (!serviceId || !templateId || !publicKey) {
        throw new Error("Email delivery service keys are missing.");
      }

      await emailjs.sendForm(serviceId, templateId, formRef.current!, publicKey);

      lastSubmitRef.current = Date.now();
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "", website: "" });
      setTimeout(() => setStatus("idle"), 6000);
    } catch (error) {
      console.error("Contact submission error:", error);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <SectionWrapper
      id="contact"
      title="Let's Build Something."
      subtitle="Open for software engineering internships, technical collaborations, and full-stack product development"
    >
      <div className="grid md:grid-cols-12 gap-8 lg:gap-10 max-w-5xl mx-auto items-start">
        {/* Left column: Direct Contact & Profiles */}
        <div className="md:col-span-5 flex flex-col gap-5">
          <div className="glass-card p-6 rounded-xl border border-border shadow-sm">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-primary block mb-2">
              Direct Inquiries
            </span>
            <h3 className="text-lg font-bold text-foreground mb-1">Get In Touch</h3>
            <p className="text-xs font-mono text-muted-foreground mb-5 leading-relaxed">
              Based in Ahmedabad, IST timezone (UTC+5:30). Expect a response within 24 hours.
            </p>

            <div className="space-y-3.5">
              <div className="flex items-center gap-3 text-sm text-foreground/85">
                <MapPin size={15} className="text-muted-foreground shrink-0" />
                <span className="text-sm text-muted-foreground">Ahmedabad, Gujarat, India</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-foreground/85">
                <Clock size={15} className="text-muted-foreground shrink-0" />
                <span className="text-sm text-muted-foreground">IST (UTC+5:30)</span>
              </div>
              <div className="flex items-center justify-between gap-3 pt-3 border-t border-border/40">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Mail size={15} className="text-primary shrink-0" />
                  <a
                    href="mailto:trikam.devasi.cg@gmail.com"
                    className="text-foreground hover:text-primary transition-colors font-mono text-xs font-semibold truncate"
                  >
                    trikam.devasi.cg@gmail.com
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email to clipboard"
                  className="p-1.5 rounded-md hover:bg-surface-elevated text-muted-foreground hover:text-foreground transition-colors shrink-0"
                >
                  {copied ? <Check size={14} className="text-primary" /> : <Copy size={14} />}
                </button>
              </div>
            </div>
          </div>

          {/* Social Profiles */}
          <div className="glass-card p-6 rounded-xl border border-border shadow-sm">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-muted-foreground block mb-3">
              Engineering Profiles &amp; Socials
            </span>
            <div className="flex flex-wrap gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-surface-elevated text-muted-foreground hover:text-foreground hover:border-border-hover hover:-translate-y-0.5 hover:bg-surface-hover active:scale-95 transition-all duration-150 text-xs font-mono"
                >
                  <Icon size={14} />
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Interactive Contact Form */}
        <div className="md:col-span-7 glass-card p-6 sm:p-7 rounded-xl border border-border shadow-sm">
          {/* Quick Starter Templates */}
          <div className="mb-5">
            <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground block mb-2 font-semibold flex items-center gap-1.5">
              <Sparkles size={11} className="text-primary" /> Quick Starter Templates
            </span>
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => handleApplyPreset(p.text)}
                  className="text-[11px] font-mono px-2.5 py-1 rounded-md border border-border bg-surface-elevated/70 text-muted-foreground hover:text-foreground hover:border-border-hover transition-colors active:scale-95"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Success / Error Alerts */}
          <AnimatePresence>
            {status === "success" && (
              <motion.div
                role="alert"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="mb-6 p-4 rounded-xl bg-primary/15 border border-primary/40 flex items-start gap-3 text-primary text-sm"
              >
                <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                <div>
                  <span className="font-mono font-bold uppercase tracking-widest block text-xs">
                    TRANSMISSION RECEIVED.
                  </span>
                  <span className="text-xs text-foreground/90">
                    Thank you for reaching out. I will respond within 24 hours.
                  </span>
                </div>
              </motion.div>
            )}
            {status === "error" && (
              <motion.div
                role="alert"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="mb-6 p-4 rounded-lg bg-destructive/10 border border-destructive/40 flex items-center gap-3 text-destructive text-sm"
              >
                <AlertCircle size={16} className="shrink-0" />
                <span>
                  Failed to send. Email me directly at{" "}
                  <a href="mailto:trikam.devasi.cg@gmail.com" className="underline font-semibold text-foreground hover:text-primary">
                    trikam.devasi.cg@gmail.com
                  </a>
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
            {/* Hidden Honeypot */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
              className="hidden"
              aria-hidden="true"
            />
            <div>
              <label htmlFor="from_name" className="block text-xs font-semibold uppercase tracking-wider text-foreground/80 mb-1.5">
                Name <span className="text-primary">*</span>
              </label>
              <input
                id="from_name"
                type="text"
                name="from_name"
                placeholder="Your name"
                required
                disabled={status === "loading"}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg bg-surface border border-border text-foreground placeholder:text-subtle-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:shadow-hard-sm transition-all duration-200 disabled:opacity-50 text-sm"
              />
            </div>

            <div>
              <label htmlFor="from_email" className="block text-xs font-semibold uppercase tracking-wider text-foreground/80 mb-1.5">
                Email <span className="text-primary">*</span>
              </label>
              <input
                id="from_email"
                type="email"
                name="from_email"
                placeholder="name@example.com"
                required
                disabled={status === "loading"}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg bg-surface border border-border text-foreground placeholder:text-subtle-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:shadow-hard-sm transition-all duration-200 disabled:opacity-50 text-sm"
              />
            </div>

            <div>
              <label htmlFor="subject" className="block text-xs font-semibold uppercase tracking-wider text-foreground/80 mb-1.5">
                Subject
              </label>
              <input
                id="subject"
                type="text"
                name="subject"
                placeholder="Internship / Collaboration / Technical Inquiry"
                disabled={status === "loading"}
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg bg-surface border border-border text-foreground placeholder:text-subtle-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200 disabled:opacity-50 text-sm"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-foreground/80">
                  Message <span className="text-primary">*</span>
                </label>
                <span className="text-[10px] font-mono text-muted-foreground">
                  {form.message.length} chars (min 10)
                </span>
              </div>
              <textarea
                id="message"
                name="message"
                placeholder="Hi Trikam, I would like to discuss..."
                rows={4}
                required
                minLength={10}
                disabled={status === "loading"}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg bg-surface border border-border text-foreground placeholder:text-subtle-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:shadow-[0_0_15px_rgba(16,185,129,0.15)] transition-all duration-200 resize-none disabled:opacity-50 text-sm"
              />
            </div>

            <MagneticButton distance={0.2} maxOffset={6} className="w-full">
              <button
                type="submit"
                disabled={status === "loading"}
                aria-label="Send message"
                className={`w-full px-6 py-3 rounded-lg font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-sm ${
                  status === "loading"
                    ? "bg-primary/50 text-primary-foreground cursor-not-allowed"
                    : "bg-primary text-primary-foreground hover:bg-primary-hover active:scale-[0.98]"
                }`}
              >
                {status === "loading" ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    Send Message
                  </>
                )}
              </button>
            </MagneticButton>
          </form>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default ContactSection;
