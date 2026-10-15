import React from "react";
import Link from "next/link";
import { Terminal, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SocialLinksList } from "@/components/ui/SocialLinksList";
import { socialLinksData } from "@/data/socialLinks";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[var(--bg-secondary)] border-t border-[var(--border-color)] mt-16 sm:mt-24 pt-12 pb-8 font-mono text-[var(--text-muted)] transition-colors">
      <Container size="full">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Brand & Mission */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
              <span className="p-1 bg-[var(--bg-panel)] border border-[var(--border-color)] text-[var(--accent-green)]">
                <Terminal className="w-3.5 h-3.5" />
              </span>
              <span>ADITYA PATIL</span>
            </div>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed max-w-sm">
              AI & Software Engineer crafting resilient digital architectures, machine learning systems, and high-performance applications.
            </p>
            <div className="inline-flex items-center gap-2 text-[11px] text-[var(--accent-green)] bg-[var(--bg-panel)] px-2.5 py-1 border border-[var(--border-color)]">
              <span className="w-1.5 h-1.5 bg-[var(--accent-green)] animate-pulse" />
              <span>SYSTEM STATUS: {SITE_CONFIG.systemStatus}</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-[var(--text-primary)] tracking-widest uppercase">
              {"//"} DIRECTORY_INDEX
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="hover:text-[var(--accent-green)] hover:translate-x-1 transition-all flex items-center gap-1.5"
                >
                  <span className="text-[var(--accent-green)]/70">{`>`}</span>
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Social Profiles */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-[var(--text-primary)] tracking-widest uppercase">
              {"//"} NETWORK_NODES
            </h3>
            <p className="text-xs text-[var(--text-muted)]">
              Connect for technical collaboration, software architecture, or engineering discussions.
            </p>
            <SocialLinksList links={socialLinksData} showLabels={true} />
          </div>
        </div>

        {/* Bottom Bar with ASCII separator */}
        <div className="pt-6 border-t border-[var(--border-color)] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[var(--text-muted)]">
          <div className="flex items-center gap-1">
            <span>© {currentYear} Aditya Patil. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-[var(--accent-green)]">
              <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-green)]" />
              SECURE_RUNTIME
            </span>
            <span>NEXT.JS v16 • REACT 19</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
