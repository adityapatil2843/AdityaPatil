import React from "react";
import { cn } from "@/lib/utils";

interface TerminalWindowProps {
  title?: string;
  statusText?: string;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  headerRight?: React.ReactNode;
}

export function TerminalWindow({
  title = "TERMINAL.EXE",
  statusText = "READY",
  children,
  className,
  bodyClassName,
  headerRight,
}: TerminalWindowProps) {
  return (
    <div
      className={cn(
        "terminal-box rounded-none overflow-hidden transition-all duration-200 border border-[var(--border-color)]",
        className
      )}
    >
      {/* 90s Window Title Bar */}
      <div className="flex items-center justify-between px-3 py-2 bg-[var(--terminal-header)] border-b border-[var(--border-color)] select-none">
        <div className="flex items-center gap-2">
          {/* Classic 3 retro window control dots */}
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-none bg-[#ef4444] border border-[#7f1d1d] inline-block opacity-80" />
            <span className="w-2.5 h-2.5 rounded-none bg-[#f59e0b] border border-[#78350f] inline-block opacity-80" />
            <span className="w-2.5 h-2.5 rounded-none bg-[#10b981] border border-[#064e3b] inline-block opacity-80" />
          </div>
          <span className="text-xs font-mono font-bold tracking-wider text-[var(--text-primary)] uppercase truncate max-w-[200px] sm:max-w-none">
            {title}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {headerRight}
          <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-mono text-[var(--accent-green)]">
            <span className="inline-block w-1.5 h-1.5 bg-[var(--accent-green)] animate-pulse" />
            <span className="font-semibold">{statusText}</span>
          </div>
        </div>
      </div>

      {/* Terminal Body */}
      <div className={cn("p-4 sm:p-6 bg-[var(--bg-panel)] text-[var(--text-primary)]", bodyClassName)}>
        {children}
      </div>
    </div>
  );
}
