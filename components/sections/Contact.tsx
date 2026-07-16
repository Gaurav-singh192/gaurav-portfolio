"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Linkedin, Phone, Send, CheckCircle } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { personalInfo } from "@/lib/data";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed to send message");
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again or email me directly.");
    } finally {
      setLoading(false);
    }
  };

  const contactLinks = [
    {
      icon: <Mail size={16} />,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      bg: "rgba(79,142,247,0.1)",
      border: "rgba(79,142,247,0.2)",
      color: "var(--accent)",
    },
    {
      icon: <Linkedin size={16} />,
      label: "LinkedIn",
      value: "gaurav-singh-a777b3302",
      href: personalInfo.linkedin,
      bg: "rgba(6,214,160,0.1)",
      border: "rgba(6,214,160,0.2)",
      color: "var(--accent3)",
    },
    {
      icon: <Phone size={16} />,
      label: "Phone",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone.replace(/\s/g, "")}`,
      bg: "rgba(124,58,237,0.1)",
      border: "rgba(124,58,237,0.2)",
      color: "var(--accent2)",
    },
  ];

  const inputClass =
    "w-full bg-[var(--bg2)] border border-[var(--border)] rounded-lg px-4 py-3 text-sm text-[var(--text)] placeholder-[var(--text3)] outline-none transition-all duration-200 focus:border-[var(--accent)] focus:shadow-[0_0_0_3px_rgba(79,142,247,0.1)] font-light";

  return (
    <section id="contact" className="relative z-10 py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <SectionHeader
            tag="Contact"
            title="Let's work together"
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-16 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <h3
              className="font-syne text-2xl font-bold text-[var(--text)] mb-4"
              style={{ letterSpacing: "-0.02em" }}
            >
              Open to exciting
              <br />
              opportunities
            </h3>
            <p className="text-[var(--text2)] text-sm leading-relaxed mb-8 font-light">
              Whether you&apos;re building the next big thing or need a developer who ships fast
              and cares about craft — I&apos;d love to talk.
            </p>

            <div className="flex flex-col gap-3">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text2)] no-underline transition-all duration-300 hover:border-[var(--border2)] hover:text-[var(--text)] hover:bg-[var(--surface2)] hover:translate-x-1"
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: link.bg, border: `1px solid ${link.border}`, color: link.color }}
                  >
                    {link.icon}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[0.65rem] uppercase tracking-widest text-[var(--text3)] mb-0.5">
                      {link.label}
                    </span>
                    <span className="text-sm truncate">{link.value}</span>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="rounded-3xl border border-[var(--border)] glass p-8"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                <CheckCircle size={48} className="text-[var(--accent3)]" />
                <h4 className="font-syne text-xl font-bold text-[var(--text)]">
                  Message Sent!
                </h4>
                <p className="text-sm text-[var(--text2)] font-light">
                  Thanks for reaching out. I&apos;ll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                  className="mt-4 text-sm text-[var(--accent)] hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-[0.7rem] uppercase tracking-widest text-[var(--text3)] mb-2">
                      Your Name
                    </label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-[0.7rem] uppercase tracking-widest text-[var(--text3)] mb-2">
                      Email
                    </label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="john@company.com"
                      className={inputClass}
                    />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-[0.7rem] uppercase tracking-widest text-[var(--text3)] mb-2">
                    Subject
                  </label>
                  <input
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Let's build something together"
                    className={inputClass}
                  />
                </div>
                <div className="mb-6">
                  <label className="block text-[0.7rem] uppercase tracking-widest text-[var(--text3)] mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell me about your project or opportunity..."
                    className={`${inputClass} resize-y min-h-[120px]`}
                  />
                </div>
                {error && (
                  <p className="text-xs text-red-400 mb-4">{error}</p>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-lg bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)] text-white font-medium text-sm transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(79,142,247,0.3)] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send size={15} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
