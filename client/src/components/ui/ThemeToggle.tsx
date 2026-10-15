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
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to paper light terminal mode" : "Switch to CRT dark phosphor mode"}
      title={isDark ? "Switch to Paper Light Terminal" : "Switch to CRT Dark Phosphor"}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono uppercase border border-[var(--border-color)] hover:border-[var(--accent-green)] bg-[var(--bg-secondary)] hover:bg-[var(--bg-panel)] text-[var(--text-secondary)] hover:text-[var(--accent-green)] transition-colors cursor-pointer select-none"
    >
      {isDark ? (
        <>
          <Sun className="w-3.5 h-3.5 text-[#00ff66]" />
          <span className="hidden md:inline">CRT_LIGHT</span>
        </>
      ) : (
        <>
          <Moon className="w-3.5 h-3.5 text-[#b45309]" />
          <span className="hidden md:inline">CRT_DARK</span>
        </>
      )}
    </button>
  );
}
