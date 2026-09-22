"use client";

import React from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Terminal } from "lucide-react";
import { useMounted } from "@/hooks/useMounted";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();

  if (!mounted) {
    return (
      <div className="w-8 h-8 border border-[#1d3c2e] bg-[#0c1410] flex items-center justify-center text-[#34d399]" />
    );
  }

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle retro phosphor / CRT paper mode"
      title={theme === "light" ? "Switch to CRT Dark Phosphor" : "Switch to Paper Light Terminal"}
      className="inline-flex items-center gap-1.5 px-2 py-1 text-xs font-mono uppercase border border-[#1d3c2e] hover:border-[#00ff66] bg-[#0c1410] text-[#34d399] hover:text-[#00ff66] transition-colors cursor-pointer select-none"
    >
      {theme === "light" ? (
        <>
          <Moon className="w-3.5 h-3.5 text-[#f59e0b]" />
          <span className="hidden md:inline">CRT_DARK</span>
        </>
      ) : (
        <>
          <Sun className="w-3.5 h-3.5 text-[#00ff66]" />
          <span className="hidden md:inline">CRT_LIGHT</span>
        </>
      )}
    </button>
  );
}
