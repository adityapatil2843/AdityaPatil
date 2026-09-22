"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, Terminal } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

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
      className="fixed inset-0 z-50 bg-[#080d0a]/95 backdrop-blur-md flex flex-col p-6 font-mono text-[#d1fae5] animate-in fade-in duration-200"
    >
      {/* Menu Header */}
      <div className="flex items-center justify-between border-b border-[#1d3c2e] pb-4 mb-6">
        <div className="flex items-center gap-2 text-[#00ff66]">
          <Terminal className="w-5 h-5" />
          <span className="text-sm font-bold tracking-wider">SYSTEM_MENU.EXE</span>
        </div>
        <button
          onClick={onClose}
          aria-label="Close navigation menu"
          className="p-2 text-[#34d399] hover:text-[#00ff66] border border-[#1d3c2e] hover:border-[#00ff66] bg-[#0c1410]"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Nav List */}
      <nav className="flex flex-col gap-3 my-auto">
        {NAV_LINKS.map((link, idx) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.name}
              href={link.href}
              onClick={onClose}
              className={`flex items-center justify-between p-3.5 border transition-all text-base ${
                isActive
                  ? "bg-[#13221b] text-[#00ff66] border-[#00ff66] shadow-[0_0_10px_rgba(0,255,102,0.15)]"
                  : "border-[#1d3c2e] text-[#a7f3d0] hover:text-[#00ff66] hover:border-[#34d399] hover:bg-[#0f1914]"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-xs text-[#34d399]/60 font-mono">0{idx + 1}.</span>
                <span className="font-bold tracking-wider">{link.name}</span>
              </div>
              <span className="text-xs text-[#00ff66]">{isActive ? "[ACTIVE]" : ">"}</span>
            </Link>
          );
        })}
      </nav>

      {/* Menu Footer */}
      <div className="border-t border-[#1d3c2e] pt-4 mt-6 flex items-center justify-between">
        <ThemeToggle />
        <div className="text-[11px] text-[#34d399]/80 font-mono">
          STATUS: {SITE_CONFIG.systemStatus}
        </div>
      </div>
    </div>
  );
}
