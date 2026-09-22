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
          "inline-flex items-center gap-2 font-mono text-xs text-[#00ff66] mb-2 tracking-widest uppercase",
          align === "center" && "justify-center"
        )}
      >
        <span className="text-[#34d399]">{`>`}</span>
        {number && <span className="opacity-80">// {number}</span>}
        {tag && <span className="text-[#34d399] font-semibold">{tag}</span>}
      </div>

      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-mono font-bold tracking-tight text-[#f3f4f6] dark:text-[#f3f4f6] uppercase">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-2 text-sm sm:text-base text-[#9ca3af] max-w-2xl font-mono">
          {subtitle}
        </p>
      )}

      <div
        className={cn(
          "mt-4 h-px bg-gradient-to-r from-[#10b981]/40 via-[#1d3c2e] to-transparent w-36",
          align === "center" && "mx-auto from-transparent via-[#10b981]/40 to-transparent w-48"
        )}
      />
    </div>
  );
}
