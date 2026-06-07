"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import { skillGroups } from "@/lib/data";

const gradients: Record<string, string> = {
  blue: "linear-gradient(to right, var(--accent), var(--accent2))",
  green: "linear-gradient(to right, var(--accent3), var(--accent))",
  purple: "linear-gradient(to right, var(--accent2), var(--accent))",
};

const iconColors: Record<string, { bg: string; border: string }> = {
  blue: { bg: "rgba(79,142,247,0.1)", border: "rgba(79,142,247,0.2)" },
  green: { bg: "rgba(6,214,160,0.1)", border: "rgba(6,214,160,0.2)" },
  purple: { bg: "rgba(124,58,237,0.1)", border: "rgba(124,58,237,0.2)" },
};

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="skills"
      className="relative z-10 py-28 px-6 bg-[var(--bg2)] border-t border-b border-[var(--border)]"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <SectionHeader
            tag="Skills"
            title="My toolkit"
            description="From pixel-perfect UIs to performant APIs — the technologies I work with daily in production."
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {skillGroups.map((group, gi) => {
            const ic = iconColors[group.color] ?? iconColors.blue;
            const grad = gradients[group.color] ?? gradients.blue;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 + gi * 0.1 }}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 transition-all duration-300 hover:border-[var(--border2)]"
              >
                {/* Group header */}
                <div className="flex items-center gap-3 mb-8">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-base border"
                    style={{ background: ic.bg, borderColor: ic.border }}
                  >
                    {group.icon}
                  </div>
                  <h3
                    className="font-syne font-bold text-[var(--text)] text-base"
                    style={{ letterSpacing: "-0.01em" }}
                  >
                    {group.title}
                  </h3>
                </div>

                {/* Skills */}
                <div className="flex flex-col gap-5">
                  {group.skills.map((skill, si) => (
                    <div key={skill.name}>
                      <div className="flex justify-between text-xs mb-2">
                        <span className="text-[var(--text2)]">{skill.name}</span>
                        <span className="text-[var(--text3)]">{skill.level}%</span>
                      </div>
                      <div className="h-0.5 rounded-full bg-[var(--border)] overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: grad }}
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{
                            duration: 1.2,
                            delay: 0.3 + gi * 0.1 + si * 0.06,
                            ease: [0.4, 0, 0.2, 1],
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
