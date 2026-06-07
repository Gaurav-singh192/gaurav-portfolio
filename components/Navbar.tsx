"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { personalInfo } from "@/lib/data";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = document.querySelectorAll("section[id]");
      let current = "";
      sections.forEach((s) => {
        if (window.scrollY >= (s as HTMLElement).offsetTop - 120)
          current = s.id;
      });
      setActive(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 px-6 h-16 flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? "backdrop-blur-xl bg-[rgba(8,12,20,0.85)] border-b border-[var(--border)]"
            : "bg-transparent"
        }`}
      >
        {/* Logo */}
        <a href="#" className="font-syne font-black text-lg tracking-tight gradient-text-blue">
          GS.
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8 list-none">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`text-sm transition-colors duration-200 hover:text-[var(--text)] ${
                  active === link.href.slice(1)
                    ? "text-[var(--text)]"
                    : "text-[var(--text2)]"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={`mailto:${personalInfo.email}`}
            className="px-4 py-2 rounded-lg border border-[var(--border2)] text-[var(--text2)] text-sm transition-all duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[rgba(79,142,247,0.05)]"
          >
            Hire Me
          </a>
          <a
            href={personalInfo.resumeUrl}
            download
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)] text-white text-sm font-medium transition-all duration-200 hover:opacity-85 hover:-translate-y-0.5"
          >
            <Download size={14} />
            Resume
          </a>
        </div>

        {/* Mobile menu btn */}
        <button
          className="md:hidden text-[var(--text2)] hover:text-[var(--text)] transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-40 backdrop-blur-xl bg-[rgba(8,12,20,0.95)] border-b border-[var(--border)] p-6 md:hidden"
          >
            <ul className="flex flex-col gap-4 list-none mb-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[var(--text2)] hover:text-[var(--text)] transition-colors text-base"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex gap-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex-1 text-center px-4 py-2 rounded-lg border border-[var(--border2)] text-[var(--text2)] text-sm"
              >
                Hire Me
              </a>
              <a
                href={personalInfo.resumeUrl}
                download
                className="flex-1 text-center flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)] text-white text-sm"
              >
                <Download size={14} />
                Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
