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
      className="w-full bg-[#050806] border-b border-[#14231b] py-1 text-[11px] font-mono text-[#34d399]/80 select-none"
    >
      <Container size="full" className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 truncate">
          <span className="flex items-center gap-1.5 text-[#00ff66]">
            <span className="w-1.5 h-1.5 bg-[#00ff66] animate-pulse" />
            <span className="font-semibold">{SITE_CONFIG.systemStatus}</span>
          </span>
          <span className="hidden sm:inline text-[#1d3c2e]">|</span>
          <span className="hidden sm:inline">BUILD: {SITE_CONFIG.systemVersion}</span>
          <span className="hidden md:inline text-[#1d3c2e]">|</span>
          <span className="hidden md:inline">LOC: {SITE_CONFIG.location}</span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden sm:inline text-[#6ee7b7]">LATENCY: ~12ms</span>
          <span className="hidden sm:inline text-[#1d3c2e]">|</span>
          <span className="text-[#a7f3d0] font-bold">
            {time ? `SYS_TIME: ${time}` : "SYS_TIME: --:--:--"}
          </span>
        </div>
      </Container>
    </aside>
  );
}
