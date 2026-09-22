import React from "react";
import Link from "next/link";
import { Terminal, ShieldCheck, Heart } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SocialLinksList } from "@/components/ui/SocialLinksList";
import { socialLinksData } from "@/data/socialLinks";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#050806] border-t border-[#14231b] mt-16 sm:mt-24 pt-12 pb-8 font-mono text-[#9ca3af]">
      <Container size="full">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Brand & Mission */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-[#d1fae5]">
              <span className="p-1 bg-[#13221b] border border-[#1d3c2e] text-[#00ff66]">
                <Terminal className="w-3.5 h-3.5" />
              </span>
              <span>ADITYA PATIL</span>
            </div>
            <p className="text-xs text-[#6ee7b7]/80 leading-relaxed max-w-sm">
              AI & Software Engineer crafting resilient digital architectures, machine learning systems, and high-performance applications.
            </p>
            <div className="inline-flex items-center gap-2 text-[11px] text-[#00ff66] bg-[#0c1410] px-2.5 py-1 border border-[#1d3c2e]">
              <span className="w-1.5 h-1.5 bg-[#00ff66] animate-pulse" />
              <span>SYSTEM STATUS: {SITE_CONFIG.systemStatus}</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-[#d1fae5] tracking-widest uppercase">
              // DIRECTORY_INDEX
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="hover:text-[#00ff66] hover:translate-x-1 transition-all flex items-center gap-1.5"
                >
                  <span className="text-[#34d399]/60">{`>`}</span>
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Social Profiles */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-[#d1fae5] tracking-widest uppercase">
              // NETWORK_NODES
            </h3>
            <p className="text-xs text-[#6ee7b7]/80">
              Connect for technical collaboration, software architecture, or engineering discussions.
            </p>
            <SocialLinksList links={socialLinksData} showLabels={true} />
          </div>
        </div>

        {/* Bottom Bar with ASCII separator */}
        <div className="pt-6 border-t border-[#14231b] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#34d399]/70">
          <div className="flex items-center gap-1">
            <span>© {currentYear} Aditya Patil. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#00ff66]" />
              SECURE_RUNTIME
            </span>
            <span>NEXT.JS v16 • REACT 19</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
