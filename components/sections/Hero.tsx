"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { personalInfo, stats } from "@/lib/data";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.4, 0, 0.2, 1] } },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 pt-32 pb-16 overflow-hidden">
      {/* Ambient orbs */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute rounded-full" style={{ width: 600, height: 600, background: "radial-gradient(circle, rgba(79,142,247,0.15), transparent 70%)", top: -200, left: -100, filter: "blur(80px)" }} />
        <div className="absolute rounded-full" style={{ width: 500, height: 500, background: "radial-gradient(circle, rgba(124,58,237,0.12), transparent 70%)", bottom: "20%", right: -150, filter: "blur(80px)" }} />
        <div className="absolute rounded-full" style={{ width: 400, height: 400, background: "radial-gradient(circle, rgba(6,214,160,0.1), transparent 70%)", top: "60%", left: "30%", filter: "blur(80px)" }} />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-3xl mx-auto"
      >

        {/* ── Badge ── */}
        <motion.div variants={item} className="flex justify-center mb-7">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--border2)] bg-[var(--surface)] text-[0.7rem] text-[var(--text2)] tracking-[0.06em] uppercase font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent3)] pulse-dot" aria-hidden="true" />
            Available for work · React &amp; Next.js Developer
          </span>
        </motion.div>

        {/* ── Headline ── */}
        <motion.h1
          variants={item}
          className="font-syne font-bold leading-[1.05] mb-5 tracking-[-0.03em]"
          style={{ fontSize: "clamp(2.6rem, 7vw, 5.5rem)" }}
        >
          <span className="block text-[var(--text)]">I write code that</span>
          <span className="block gradient-text">ships &amp; scales.</span>
        </motion.h1>

        {/* ── Sub ── */}
        <motion.p
          variants={item}
          className="max-w-[520px] mx-auto text-[var(--text2)] leading-[1.75] mb-7 font-light"
          style={{ fontSize: "clamp(0.95rem, 2vw, 1.05rem)" }}
        >
          Hey, I&apos;m{" "}
          <span className="text-[var(--text)] font-medium">Gaurav Singh</span> — a
          Frontend Developer who obsesses over clean architecture, sub-second load
          times, and UIs that just{" "}
          <span className="text-[var(--text)] font-normal italic">feel</span> right.
          Currently open to full-time roles and freelance projects.
        </motion.p>

        {/* ── Code snippet ── */}
        <motion.div
          variants={item}
          className="mx-auto mb-9 max-w-[400px] rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4 text-left leading-[1.9]"
          style={{ fontFamily: "'DM Mono', 'Fira Code', 'Cascadia Code', monospace", fontSize: "0.72rem" }}
        >
          <div className="text-[var(--text3)] mb-0.5">// my stack in one line</div>
          <div>
            <span className="text-[var(--accent2)]">const </span>
            <span className="text-[var(--accent)]">gaurav</span>
            <span className="text-[var(--text2)]"> = </span>
            <span className="text-[var(--accent3)]">{"{"}</span>
          </div>
          <div className="pl-5">
            <span className="text-[var(--text2)]">frontend</span>
            <span className="text-[var(--text3)]">: </span>
            <span className="text-[var(--gold)]">&quot;React · Next.js · TypeScript&quot;</span>
            <span className="text-[var(--text3)]">,</span>
          </div>
          <div className="pl-5">
            <span className="text-[var(--text2)]">backend</span>
            <span className="text-[var(--text3)]">: </span>
            <span className="text-[var(--gold)]">&quot;Node · Express · MySQL&quot;</span>
            <span className="text-[var(--text3)]">,</span>
          </div>
          <div className="pl-5">
            <span className="text-[var(--text2)]">superpower</span>
            <span className="text-[var(--text3)]">: </span>
            <span className="text-[var(--gold)]">&quot;turning Figma into fast UIs&quot;</span>
          </div>
          <div><span className="text-[var(--accent3)]">{"}"}</span></div>
        </motion.div>

        {/* ── CTA buttons ── */}
        <motion.div variants={item} className="flex flex-wrap gap-3 justify-center mb-12">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-[var(--accent)] text-white font-medium transition-all duration-300 hover:bg-[#6b9ff8] hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(79,142,247,0.3)]"
            style={{ fontSize: "0.9rem" }}
          >
            See My Work
            <ArrowRight size={15} />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-lg border border-[var(--border2)] bg-[var(--surface)] text-[var(--text2)] font-medium transition-all duration-300 hover:border-[var(--text3)] hover:text-[var(--text)] hover:-translate-y-0.5"
            style={{ fontSize: "0.9rem" }}
          >
            Let&apos;s Talk
          </a>
        </motion.div>

        {/* ── Stats ── */}
        <motion.div variants={item} className="flex flex-wrap gap-8 md:gap-12 justify-center mb-7">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-syne font-bold text-[var(--text)]" style={{ fontSize: "clamp(1.6rem, 3vw, 2rem)", letterSpacing: "-0.03em" }}>
                {s.num}
              </div>
              <div className="text-[var(--text3)] uppercase mt-1" style={{ fontSize: "0.67rem", letterSpacing: "0.1em" }}>
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* ── Divider ── */}
        <motion.div variants={item} className="flex items-center gap-4 justify-center mb-5">
          <div className="h-px w-14 bg-[var(--border)]" />
          <span className="text-[var(--text3)] uppercase" style={{ fontSize: "0.65rem", letterSpacing: "0.1em" }}>
            find me on
          </span>
          <div className="h-px w-14 bg-[var(--border)]" />
        </motion.div>

        {/* ── Social links ── */}
        <motion.div variants={item} className="flex gap-2.5 justify-center">
          {[
            { href: personalInfo.linkedin, icon: <Linkedin size={15} />, label: "LinkedIn" },
            { href: personalInfo.github,   icon: <Github size={15} />,   label: "GitHub"   },
            { href: `mailto:${personalInfo.email}`, icon: <Mail size={15} />, label: "Email" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={link.label}
              className="w-9 h-9 rounded-lg border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center text-[var(--text2)] transition-all duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[rgba(79,142,247,0.1)]"
            >
              {link.icon}
            </a>
          ))}
        </motion.div>

      </motion.div>

      {/* ── Scroll indicator ── */}
      <div className="animate-float absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2 text-[var(--text3)]">
          <div className="w-px h-8 bg-gradient-to-b from-[var(--text3)] to-transparent" />
          <span style={{ fontFamily: "monospace", fontSize: "0.62rem", letterSpacing: "0.12em" }}>↓ scroll</span>
        </div>
      </div>
    </section>
  );
}