import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  tag: string;
  title: string;
  description?: string;
  className?: string;
  centered?: boolean;
}

export default function SectionHeader({
  tag,
  title,
  description,
  className,
  centered = false,
}: SectionHeaderProps) {
  return (
    <div className={cn(centered && "text-center", className)}>
      <div className="w-12 h-0.5 bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)] rounded-full mb-4" />
      <span className="inline-block text-xs font-semibold tracking-[0.15em] uppercase text-[var(--accent)] px-3 py-1 rounded-full bg-[rgba(79,142,247,0.1)] border border-[rgba(79,142,247,0.2)] mb-4">
        {tag}
      </span>
      <h2
        className="font-syne text-4xl md:text-5xl font-bold tracking-tight text-[var(--text)] mb-4"
        style={{ letterSpacing: "-0.03em" }}
      >
        {title}
      </h2>
      {description && (
        <p className="text-[var(--text2)] text-base max-w-xl leading-relaxed font-light">
          {description}
        </p>
      )}
    </div>
  );
}
