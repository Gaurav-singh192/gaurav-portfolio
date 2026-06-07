"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Github, Linkedin, Phone } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { personalInfo, highlights, certifications } from "@/lib/data";

const colorMap: Record<string, string> = {
  blue: "rgba(79,142,247,0.1)",
  green: "rgba(6,214,160,0.1)",
  purple: "rgba(124,58,237,0.1)",
};
const borderMap: Record<string, string> = {
  blue: "rgba(79,142,247,0.2)",
  green: "rgba(6,214,160,0.2)",
  purple: "rgba(124,58,237,0.2)",
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative z-10 py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <SectionHeader tag="About" title="Who I am" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-16 items-start">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            {personalInfo.bio.map((para, i) => (
              <p
                key={i}
                className="text-[var(--text2)] text-base leading-relaxed mb-5 font-light"
              >
                {para}
              </p>
            ))}

            {/* Highlights */}
            <div className="flex flex-col gap-3 mt-8">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                  className="flex items-start gap-4 p-5 rounded-xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 hover:border-[var(--border2)] hover:bg-[var(--surface2)] hover:translate-x-1"
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 text-lg"
                    style={{
                      background: colorMap[h.color],
                      border: `1px solid ${borderMap[h.color]}`,
                    }}
                  >
                    {h.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[var(--text)] mb-1">{h.title}</h4>
                    <p className="text-xs text-[var(--text3)] leading-relaxed">{h.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Certifications */}
            <div className="flex flex-wrap gap-3 mt-8">
              {certifications.map((cert) => (
                <div
                  key={cert}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--border2)] bg-[var(--surface)] text-xs text-[var(--text2)]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold)] flex-shrink-0" />
                  {cert}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Profile card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:sticky lg:top-24"
          >
            <div className="rounded-3xl border border-[var(--border)] glass p-8 text-center">
              {/* Avatar */}
              <div className="relative w-32 h-32 rounded-full mx-auto mb-6 overflow-hidden border-2 border-[var(--border2)]">
                <Image
                  src="/gaurav.jpg"
                  alt="Gaurav Singh"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[rgba(79,142,247,0.2)] to-[rgba(124,58,237,0.2)]" />
              </div>

              <h3
                className="font-syne text-xl font-bold text-[var(--text)] mb-1"
                style={{ letterSpacing: "-0.02em" }}
              >
                {personalInfo.name}
              </h3>
              <p className="text-sm text-[var(--accent)] mb-4">{personalInfo.role}</p>

              {/* Availability */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(6,214,160,0.1)] border border-[rgba(6,214,160,0.2)] text-[var(--accent3)] text-xs font-medium mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent3)] pulse-dot" />
                Available for work
              </div>

              {/* Social links */}
              <div className="flex gap-3 justify-center mb-6">
                {[
                  { href: personalInfo.linkedin, icon: <Linkedin size={16} />, label: "LinkedIn" },
                  { href: personalInfo.github, icon: <Github size={16} />, label: "GitHub" },
                  {
                    href: `tel:${personalInfo.phone.replace(/\s/g, "")}`,
                    icon: <Phone size={16} />,
                    label: "Phone",
                  },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="w-10 h-10 rounded-lg border border-[var(--border)] bg-[var(--bg2)] flex items-center justify-center text-[var(--text2)] transition-all duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[rgba(79,142,247,0.1)]"
                  >
                    {link.icon}
                  </a>
                ))}
              </div>

              <div className="h-px bg-[var(--border)] mb-6" />

              {/* Details */}
              {[
                { key: "Location", val: `${personalInfo.location} 🇮🇳` },
                { key: "Education", val: personalInfo.education },
                { key: "CGPA", val: personalInfo.cgpa },
                { key: "Phone", val: personalInfo.phone },
              ].map((d) => (
                <div
                  key={d.key}
                  className="flex justify-between items-center mb-3 last:mb-0"
                >
                  <span className="text-xs uppercase tracking-widest text-[var(--text3)]">
                    {d.key}
                  </span>
                  <span className="text-xs text-[var(--text2)]">{d.val}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
