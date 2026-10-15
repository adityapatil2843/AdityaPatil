import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: "default" | "active" | "amber" | "cyan" | "outline";
  className?: string;
  size?: "sm" | "md";
}

export function Badge({
  children,
  variant = "default",
  size = "md",
  className,
  ...props
}: BadgeProps) {
  const variantStyles = {
    default:
      "bg-emerald-50 text-emerald-800 border-emerald-300 dark:bg-[#13221b] dark:text-[#34d399] dark:border-[#1d3c2e]",
    active:
      "bg-emerald-100 text-emerald-900 border-emerald-400 font-semibold shadow-xs dark:bg-[#052e16] dark:text-[#00ff66] dark:border-[#00ff66]/40 dark:shadow-[0_0_8px_rgba(0,255,102,0.15)]",
    amber:
      "bg-amber-50 text-amber-900 border-amber-300 dark:bg-[#2d1e08] dark:text-[#fbbf24] dark:border-[#78350f]",
    cyan:
      "bg-sky-50 text-sky-900 border-sky-300 dark:bg-[#082f3b] dark:text-[#22d3ee] dark:border-[#0e7490]",
    outline:
      "bg-transparent text-[var(--text-muted)] border-[var(--border-color)] hover:border-[var(--border-bright)]",
  };

  const sizeStyles = {
    sm: "text-[11px] px-2 py-0.5 tracking-wider",
    md: "text-xs px-2.5 py-1 tracking-wider",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 font-mono uppercase border transition-colors select-none",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
