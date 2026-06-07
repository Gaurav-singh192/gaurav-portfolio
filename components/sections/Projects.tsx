"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Github, ExternalLink } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";

const accentColors: Record<string, { bg: string; border: string }> = {
  blue: { bg: "rgba(79,142,247,0.1)", border: "rgba(79,142,247,0.2)" },
  green: { bg: "rgba(6,214,160,0.1)", border: "rgba(6,214,160,0.2)" },
  purple: { bg: "rgba(124,58,237,0.1)", border: "rgba(124,58,237,0.2)" },
  gold: { bg: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.3)" },
};

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="relative z-10 py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <SectionHeader
            tag="Projects"
            title="Things I've built"
            description="A selection of projects spanning fintech dashboards, real-time systems, and hospitality platforms."
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
          {projects.map((p, i) => {
            const accent = accentColors[p.accentColor] ?? accentColors.blue;
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.1 }}
                className={cn(
                  "group relative rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 transition-all duration-300 cursor-default",
                  "hover:border-[var(--border2)] hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)]",
                  p.featured && "md:col-span-2"
                )}
                style={
                  p.inProgress
                    ? { borderColor: "rgba(245,158,11,0.25)" }
                    : undefined
                }
              >
                {/* Hover gradient overlay */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[rgba(79,142,247,0.03)] to-[rgba(124,58,237,0.03)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="relative">
                  {/* Header */}
                  <div className="flex justify-between items-start mb-6">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl border"
                      style={{ background: accent.bg, borderColor: accent.border }}
                    >
                      {p.icon}
                    </div>
                    <div className="flex items-center gap-2">
                      {p.inProgress && (
                        <span
                          className="text-[0.65rem] font-semibold px-2.5 py-1 rounded-full"
                          style={{
                            background: "rgba(245,158,11,0.1)",
                            border: "1px solid rgba(245,158,11,0.3)",
                            color: "var(--gold)",
                          }}
                        >
                          IN PROGRESS
                        </span>
                      )}
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="w-8 h-8 rounded-lg border border-[var(--border)] bg-[var(--bg2)] flex items-center justify-center text-[var(--text3)] transition-all hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <Github size={14} />
                      </a>
                      {p.live && (
                        <a
                          href={p.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Live demo"
                          className="w-8 h-8 rounded-lg border border-[var(--border)] bg-[var(--bg2)] flex items-center justify-center text-[var(--text3)] transition-all hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        >
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Title */}
                  <h3
                    className="font-syne text-xl font-bold text-[var(--text)] mb-3"
                    style={{ letterSpacing: "-0.01em" }}
                  >
                    {p.title}
                  </h3>

                  {/* Metric badges */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {p.badges.map((b) => (
                      <span
                        key={b}
                        className="text-[0.7rem] px-2.5 py-0.5 rounded-full font-medium"
                        style={{
                          background: "rgba(6,214,160,0.1)",
                          border: "1px solid rgba(6,214,160,0.2)",
                          color: "var(--accent3)",
                        }}
                      >
                        {b}
                      </span>
                    ))}
                  </div>

                  {/* Description */}
                  <p className="text-sm text-[var(--text2)] leading-relaxed mb-6 font-light">
                    {p.desc}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[0.7rem] px-2.5 py-1 rounded-full border border-[var(--border)] bg-[var(--bg2)] text-[var(--text3)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
