"use client";

import React, { useState, useEffect } from "react";
import { TerminalWindow } from "@/components/ui/TerminalWindow";

interface HeroTerminalVisualProps {
  welcomeLines: string[];
}

export function HeroTerminalVisual({ welcomeLines }: HeroTerminalVisualProps) {
  const [lines, setLines] = useState<string[]>([]);
  const [inputVal, setInputVal] = useState("");
  const [history, setHistory] = useState<string[]>([]);

  // Simulated Boot Sequence
  useEffect(() => {
    let currentIdx = 0;
    const interval = setInterval(() => {
      if (currentIdx < welcomeLines.length) {
        setLines((prev) => [...prev, welcomeLines[currentIdx]]);
        currentIdx++;
      } else {
        clearInterval(interval);
      }
    }, 280);

    return () => clearInterval(interval);
  }, [welcomeLines]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    let response = "";
    switch (cmd) {
      case "help":
        response = "COMMANDS: about, projects, skills, contact, clear, date";
        break;
      case "about":
        response = "REDIRECT: Run `/about` in your browser to view full biography.";
        break;
      case "projects":
        response = "FOUND: 5 pinned GitHub engineering projects.";
        break;
      case "skills":
        response = "STACK: TypeScript, Python, React, Next.js, Node.js, PyTorch, MongoDB, Docker";
        break;
      case "contact":
        response = "EMAIL: adityapatil.dev@gmail.com";
        break;
      case "clear":
        setHistory([]);
        setInputVal("");
        return;
      case "date":
        response = new Date().toUTCString();
        break;
      default:
        response = `COMMAND_NOT_FOUND: '${cmd}'. Type 'help' for available commands.`;
    }

    setHistory((prev) => [...prev, `> ${inputVal}`, response]);
    setInputVal("");
  };

  return (
    <TerminalWindow
      title="PORTFOLIO.EXE"
      statusText="ONLINE"
      className="w-full shadow-2xl"
      bodyClassName="h-[280px] sm:h-[320px] flex flex-col justify-between overflow-y-auto font-mono text-xs"
    >
      {/* Boot Logs */}
      <div className="space-y-1.5 overflow-y-auto pr-1">
        <div className="text-[var(--text-muted)] mb-2">{"//"} INITIALIZING SYSTEM CORE...</div>
        {lines.map((line, idx) => (
          <div key={idx} className="text-[var(--text-secondary)] flex items-start gap-1.5">
            <span className="text-[var(--accent-green)] font-bold">{`>`}</span>
            <span>{line}</span>
          </div>
        ))}

        {history.map((h, i) => (
          <div
            key={i}
            className={
              h.startsWith(">")
                ? "text-[var(--accent-green)] font-semibold"
                : "text-[var(--text-muted)] pl-2"
            }
          >
            {h}
          </div>
        ))}
      </div>

      {/* Interactive Command Input */}
      <form
        onSubmit={handleCommand}
        className="mt-3 pt-2 border-t border-[var(--border-color)] flex items-center gap-2"
      >
        <span className="text-[var(--accent-green)] font-bold">{`guest@aditya:~$`}</span>
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="type 'help'..."
          aria-label="Terminal command prompt"
          className="bg-transparent text-[var(--accent-green)] focus:outline-none flex-1 text-xs font-mono placeholder-[var(--text-dim)]/50"
        />
        <span className="w-2 h-3.5 bg-[var(--accent-green)] animate-terminal-cursor" />
      </form>
    </TerminalWindow>
  );
}
