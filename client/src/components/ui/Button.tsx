import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "terminal";
  size?: "sm" | "md" | "lg";
  href?: string;
  external?: boolean;
  download?: boolean | string;
  target?: string;
  rel?: string;
  className?: string;
  icon?: React.ReactNode;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  external,
  download,
  target,
  rel,
  className,
  icon,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-mono uppercase font-medium transition-all duration-150 disabled:opacity-50 disabled:pointer-events-none cursor-pointer select-none text-center";

  const variantStyles = {
    primary:
      "bg-[#047857] text-white hover:bg-[#065f46] border border-[#047857] shadow-sm dark:bg-[#00ff66] dark:text-[#050807] dark:border-[#00ff66] dark:hover:bg-[#10b981] dark:hover:border-[#10b981] dark:hover:shadow-[0_0_12px_rgba(0,255,102,0.3)] active:translate-y-0.5",
    secondary:
      "bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-color)] hover:bg-[var(--bg-panel)] hover:border-[var(--accent-green)] hover:text-[var(--accent-green)] active:translate-y-0.5",
    outline:
      "bg-transparent text-[var(--text-primary)] border border-[var(--border-color)] hover:border-[var(--accent-green)] hover:text-[var(--accent-green)] active:translate-y-0.5",
    ghost:
      "bg-transparent text-[var(--text-muted)] hover:text-[var(--accent-green)] hover:bg-[var(--bg-secondary)]",
    terminal:
      "bg-[var(--bg-panel)] text-[var(--accent-green)] border border-[var(--border-color)] hover:border-[var(--accent-green)] hover:shadow-[0_0_8px_var(--accent-glow)]",
  };

  const sizeStyles = {
    sm: "text-xs px-3 py-1.5",
    md: "text-xs sm:text-sm px-4 py-2",
    lg: "text-sm sm:text-base px-6 py-3",
  };

  const combinedClassName = cn(
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  if (href) {
    if (external || download) {
      return (
        <a
          href={href}
          download={download}
          target={target || (external ? "_blank" : undefined)}
          rel={rel || (external ? "noopener noreferrer" : undefined)}
          className={combinedClassName}
        >
          {icon && <span className="shrink-0">{icon}</span>}
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClassName}>
        {icon && <span className="shrink-0">{icon}</span>}
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClassName} {...props}>
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </button>
  );
}
