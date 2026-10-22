"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Terminal, X, Home, User, FolderGit2, FileText, Mail, Sparkles } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}
const getLinkIcon = (name: string) => {
  switch (name.toLowerCase()) {
    case 'home': return <Home className="w-4 h-4" />;
    case 'projects': return <FolderGit2 className="w-4 h-4" />;
    case 'about': return <User className="w-4 h-4" />;
    case 'blog': return <FileText className="w-4 h-4" />;
    case 'contact': return <Mail className="w-4 h-4" />;
    default: return <Sparkles className="w-4 h-4" />;
  }
};

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Lock scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Navigation Menu"
      className="fixed inset-0 z-50 bg-[var(--bg-primary)]/90 backdrop-blur-2xl backdrop-saturate-200 flex flex-col p-6 font-mono text-[var(--text-primary)] animate-in fade-in duration-300"
    >
      {/* Menu Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
        <div className="flex items-center gap-2.5">
          <span className="p-2 bg-gradient-to-br from-[var(--bg-secondary)] to-[var(--bg-panel)] border border-white/10 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 shadow-inner rounded-xl">
            <Terminal className="w-4 h-4 text-purple-400" />
          </span>
          <span className="text-xs font-bold tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
            SYSTEM_MENU.EXE
          </span>
        </div>

        {/* Close Button with Gemini Glow Border */}
        <div className="relative p-[1px] rounded-full overflow-hidden group/close">
          <div className="absolute inset-0 bg-[conic-gradient(from_var(--angle),#4285F4,#9b51e0,#ea4335,#fbbc05,#34a853,#4285F4)] animate-glow-border opacity-70 group-hover/close:opacity-100 transition-opacity" />
          <button
            onClick={onClose}
            aria-label="Close navigation menu"
            className="relative p-2.5 text-[var(--text-secondary)] hover:text-white bg-[var(--bg-secondary)] hover:bg-purple-500/20 cursor-pointer rounded-full transition-all duration-200 hover:scale-105 active:scale-95 flex items-center justify-center"
          >
            <X className="w-4 h-4 transition-transform group-hover/close:rotate-90 duration-300" />
          </button>
        </div>
      </div>

      {/* Nav List with Gemini Border Card on Active Link */}
      <nav className="flex flex-col gap-3.5 my-auto max-w-md w-full mx-auto">
        {NAV_LINKS.map((link, idx) => {
          const isActive = pathname === link.href;

          if (isActive) {
            return (
              /* Active Nav Item with Spinning Gemini Border */
              <div key={link.name} className="relative p-[1.5px] rounded-2xl overflow-hidden group/active">
                <div className="absolute inset-0 bg-[conic-gradient(from_var(--angle),#4285F4,#9b51e0,#ea4335,#fbbc05,#34a853,#4285F4)] animate-glow-border opacity-100" />
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="relative flex items-center justify-between p-4 bg-[var(--bg-primary)]/90 backdrop-blur-xl rounded-[14px] text-base font-bold tracking-wider text-[var(--text-primary)] transition-transform duration-200"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="text-purple-400 font-mono text-xs">0{idx + 1}.</span>
                    <span className="text-purple-400">{getLinkIcon(link.name)}</span>
                    <span className="uppercase">{link.name}</span>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 font-semibold tracking-normal">
                    [ACTIVE]
                  </span>
                </Link>
              </div>
            );
          }

          return (
            /* Inactive Nav Item */
            <Link
              key={link.name}
              href={link.href}
              onClick={onClose}
              className="flex items-center justify-between p-4 border border-white/10 rounded-2xl bg-[var(--bg-secondary)]/50 hover:bg-purple-500/10 hover:border-purple-500/30 text-[var(--text-secondary)] hover:text-white transition-all duration-200 text-base font-semibold tracking-wider hover:scale-[1.02] active:scale-[0.98]"
            >
              <div className="flex items-center gap-3.5">
                <span className="text-xs text-[var(--text-muted)] font-mono">0{idx + 1}.</span>
                <span className="text-[var(--text-muted)]">{getLinkIcon(link.name)}</span>
                <span className="uppercase">{link.name}</span>
              </div>
              <span className="text-xs text-[var(--text-muted)] group-hover:text-purple-400 transition-colors">
                &gt;
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Menu Footer */}
      <div className="border-t border-white/10 pt-4 mt-6 flex items-center justify-between">
        <ThemeToggle />
        <div className="flex items-center gap-2 text-[11px] text-[var(--text-muted)] font-mono">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>STATUS: {SITE_CONFIG.systemStatus}</span>
        </div>
      </div>
    </div>
  );
}
