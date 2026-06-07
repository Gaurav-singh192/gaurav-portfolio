"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { forwardRef } from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost" | "gradient";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
  href?: string;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, href, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-300 cursor-pointer border-0 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2";

    const variants = {
      primary:
        "bg-[var(--accent)] text-white hover:bg-[#6b9ff8] hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(79,142,247,0.3)]",
      outline:
        "border border-[var(--border2)] bg-transparent text-[var(--text2)] hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[rgba(79,142,247,0.05)]",
      ghost:
        "border border-[var(--border2)] bg-[var(--surface)] text-[var(--text2)] hover:border-[var(--text3)] hover:text-[var(--text)] hover:-translate-y-0.5",
      gradient:
        "bg-gradient-to-br from-[var(--accent)] to-[var(--accent2)] text-white hover:opacity-85 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(79,142,247,0.3)]",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-5 py-2.5 text-sm",
      lg: "px-8 py-3.5 text-base",
    };

    if (href) {
      return (
        <motion.a
          href={href}
          className={cn(baseStyles, variants[variant], sizes[size], className)}
          whileTap={{ scale: 0.97 }}
        >
          {children}
        </motion.a>
      );
    }

    return (
      <motion.button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        whileTap={{ scale: 0.97 }}
        {...(props as React.ComponentProps<typeof motion.button>)}
      >
        {children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";

export default Button;
