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
        "terminal-box rounded-none overflow-hidden transition-all duration-200",
        className
      )}
    >
      {/* 90s Window Title Bar */}
      <div className="flex items-center justify-between px-3 py-2 bg-[#121c17] dark:bg-[#121c17] border-b border-[#1d3c2e] select-none">
        <div className="flex items-center gap-2">
          {/* Classic 3 retro window control dots */}
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-none bg-[#ef4444] border border-[#7f1d1d] inline-block opacity-80" />
            <span className="w-2.5 h-2.5 rounded-none bg-[#f59e0b] border border-[#78350f] inline-block opacity-80" />
            <span className="w-2.5 h-2.5 rounded-none bg-[#10b981] border border-[#064e3b] inline-block opacity-80" />
          </div>
          <span className="text-xs font-mono font-bold tracking-wider text-[#d1fae5] uppercase truncate max-w-[200px] sm:max-w-none">
            {title}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {headerRight}
          <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-mono text-[#00ff66]">
            <span className="inline-block w-1.5 h-1.5 bg-[#00ff66] animate-pulse" />
            <span>{statusText}</span>
          </div>
        </div>
      </div>

      {/* Terminal Body */}
      <div className={cn("p-4 sm:p-6 bg-[#090d0b] dark:bg-[#090d0b]", bodyClassName)}>
        {children}
      </div>
    </div>
  );
}
