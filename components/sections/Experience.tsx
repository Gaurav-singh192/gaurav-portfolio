"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import { experiences } from "@/lib/data";

const colorAccent: Record<string, string> = {
  blue: "var(--accent)",
  purple: "var(--accent2)",
};

function formatAchievement(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="text-[var(--accent)] font-medium">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="experience"
      className="relative z-10 py-28 px-6 bg-[var(--bg2)] border-t border-b border-[var(--border)]"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <SectionHeader
            tag="Experience"
            title="Where I've worked"
            description="Building real products for real users — at a fintech platform processing transactions at scale."
          />
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-16 pl-8">
          {/* Timeline line */}
          <div
            className="absolute left-0 top-2 bottom-2 w-px"
            style={{
              background: "linear-gradient(to bottom, var(--accent), var(--accent2), transparent)",
            }}
          />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.15 }}
              className="relative mb-12 last:mb-0 pl-8"
            >
              {/* Dot */}
              <div
                className="absolute left-[-2.45rem] top-1.5 w-3 h-3 rounded-full border-2 bg-[var(--bg)]"
                style={{ borderColor: colorAccent[exp.color] }}
              />

              {/* Card */}
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 transition-all duration-300 hover:border-[var(--border2)] hover:bg-[var(--surface2)]">
                <div className="flex flex-wrap gap-4 justify-between items-start mb-6">
                  <div>
                    <div
                      className="text-xs font-semibold uppercase tracking-widest mb-1"
                      style={{ color: colorAccent[exp.color] }}
                    >
                      {exp.company} · {exp.location}
                    </div>
                    <div
                      className="font-syne text-xl font-semibold text-[var(--text)]"
                      style={{ letterSpacing: "-0.01em" }}
                    >
                      {exp.role}
                    </div>
                  </div>
                  <span className="text-xs text-[var(--text3)] px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--bg2)] whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>

                <ul className="flex flex-col gap-3 list-none">
                  {exp.achievements.map((ach, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-[var(--text2)] leading-relaxed">
                      <span
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2"
                        style={{ background: colorAccent[exp.color] }}
                      />
                      <span>{formatAchievement(ach)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
