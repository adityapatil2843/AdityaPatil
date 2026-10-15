import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  number?: string;
  tag?: string;
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  number,
  tag,
  title,
  subtitle,
  className,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-8 sm:mb-12",
        align === "center" ? "text-center mx-auto" : "text-left",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-2 font-mono text-xs text-[var(--accent-green)] mb-2 tracking-widest uppercase",
          align === "center" && "justify-center"
        )}
      >
        <span className="text-[var(--accent-green)] font-bold">{`>`}</span>
        {number && <span className="opacity-80">{"//"} {number}</span>}
        {tag && <span className="font-semibold">{tag}</span>}
      </div>

      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-mono font-bold tracking-tight text-[var(--text-primary)] uppercase">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] max-w-2xl font-mono">
          {subtitle}
        </p>
      )}

      <div
        className={cn(
          "mt-4 h-px bg-gradient-to-r from-[var(--accent-green)]/40 via-[var(--border-color)] to-transparent w-36",
          align === "center" && "mx-auto from-transparent via-[var(--accent-green)]/40 to-transparent w-48"
        )}
      />
    </div>
  );
}
