"use client";

import React from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useMounted } from "@/hooks/useMounted";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono uppercase border border-[var(--border-color)] bg-[var(--bg-secondary)] opacity-60 w-[38px] md:w-[105px] h-[28px]"
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <div className="relative p-[1px] rounded-full overflow-hidden group/theme">
  {/* Animated Conic Gradient Rainbow Border */}
  <div className="absolute inset-0 bg-[conic-gradient(from_var(--angle),#4285F4,#9b51e0,#ea4335,#fbbc05,#34a853,#4285F4)] animate-glow-border opacity-70 group-hover/theme:opacity-100 transition-opacity" />

  <button
    type="button"
    onClick={toggleTheme}
    aria-label={isDark ? "Switch to paper light terminal mode" : "Switch to CRT dark phosphor mode"}
    title={isDark ? "Switch to Paper Light Terminal" : "Switch to CRT Dark Phosphor"}
    className="relative inline-flex items-center gap-2 px-3 py-1.5 text-xs font-mono font-semibold uppercase tracking-wider bg-[var(--bg-secondary)] hover:bg-purple-500/15 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all duration-200 rounded-full hover:scale-105 active:scale-95 cursor-pointer select-none"
  >
    {isDark ? (
      <>
        <Sun className="w-3.5 h-3.5 text-amber-400 transition-transform group-hover/theme:rotate-45 duration-300" />
        <span className="hidden md:inline text-[11px] tracking-widest text-amber-300">LIGHT</span>
      </>
    ) : (
      <>
        <Moon className="w-3.5 h-3.5 text-purple-400 transition-transform group-hover/theme:-rotate-12 duration-300" />
        <span className="hidden md:inline text-[11px] tracking-widest text-purple-300">DARK</span>
      </>
    )}
  </button>
</div>
  );
}
