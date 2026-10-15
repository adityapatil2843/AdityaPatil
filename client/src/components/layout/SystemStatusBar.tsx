"use client";

import React, { useState, useEffect } from "react";
import { SITE_CONFIG } from "@/lib/constants";
import { Container } from "@/components/ui/Container";

export function SystemStatusBar() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <aside
      aria-label="System telemetry bar"
      className="w-full bg-[var(--bg-secondary)] border-b border-[var(--border-color)] py-1 text-[11px] font-mono text-[var(--text-muted)] select-none transition-colors"
    >
      <Container size="full" className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 truncate">
          <span className="flex items-center gap-1.5 text-[var(--accent-green)]">
            <span className="w-1.5 h-1.5 bg-[var(--accent-green)] animate-pulse" />
            <span className="font-semibold">{SITE_CONFIG.systemStatus}</span>
          </span>
          <span className="hidden sm:inline text-[var(--border-color)]">|</span>
          <span className="hidden sm:inline">BUILD: {SITE_CONFIG.systemVersion}</span>
          <span className="hidden md:inline text-[var(--border-color)]">|</span>
          <span className="hidden md:inline">LOC: {SITE_CONFIG.location}</span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden sm:inline text-[var(--text-muted)]">LATENCY: ~12ms</span>
          <span className="hidden sm:inline text-[var(--border-color)]">|</span>
          <span className="text-[var(--text-secondary)] font-bold">
            {time ? `SYS_TIME: ${time}` : "SYS_TIME: --:--:--"}
          </span>
        </div>
      </Container>
    </aside>
  );
}
