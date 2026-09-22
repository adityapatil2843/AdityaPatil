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
      "bg-[#13221b] text-[#10b981] border-[#1d3c2e] dark:bg-[#13221b] dark:text-[#34d399] dark:border-[#1d3c2e]",
    active:
      "bg-[#052e16] text-[#00ff66] border-[#00ff66]/40 shadow-[0_0_8px_rgba(0,255,102,0.15)]",
    amber:
      "bg-[#2d1e08] text-[#fbbf24] border-[#78350f] dark:bg-[#2d1e08] dark:text-[#fbbf24] dark:border-[#78350f]",
    cyan:
      "bg-[#082f3b] text-[#22d3ee] border-[#0e7490] dark:bg-[#082f3b] dark:text-[#22d3ee] dark:border-[#0e7490]",
    outline:
      "bg-transparent text-[#9ca3af] border-[#374151] hover:border-[#6b7280]",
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
