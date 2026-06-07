import { personalInfo } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 border-t border-[var(--border)] py-8 px-6 text-center">
      <p className="text-xs text-[var(--text3)]">
        Designed &amp; built by{" "}
        <a href="#" className="text-[var(--accent)] hover:underline">
          {personalInfo.name}
        </a>{" "}
        · {personalInfo.location} · {year}
      </p>
      <p className="text-xs text-[var(--text3)] mt-2">
        React.js · Next.js · TypeScript · Tailwind CSS · Framer Motion
      </p>
    </footer>
  );
}
