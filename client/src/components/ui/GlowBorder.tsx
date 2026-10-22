
import React from "react";

type GlowBorderProps = {
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
  padding?: string;
  hover?: boolean;
};

export function GlowBorder({
  children,
  className = "",
  contentClassName = "",
  padding = "1.5px",
  hover = false,
}: GlowBorderProps) {
  return (
    <div
      className={`relative isolate overflow-hidden ${className}`}
      style={{ padding }}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-[inherit]
        bg-[conic-gradient(from_var(--angle),#4285F4,#9b51e0,#ea4335,#fbbc05,#34a853,#4285F4)]
        animate-glow-border ${
          hover
            ? "opacity-60 transition-opacity duration-300 hover:opacity-100"
            : "opacity-90"
        }`}
      />

      <div className={`relative ${contentClassName}`}>
        {children}
      </div>
    </div>
  );
}
