"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Terminal } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 border-b ${
          isScrolled
            ? "bg-[#080d0a]/90 backdrop-blur-md border-[#1d3c2e] shadow-lg shadow-black/40"
            : "bg-[#080c0a] border-[#14231b]"
        }`}
      >
        <Container size="full" className="flex items-center justify-between h-14 sm:h-16">
          {/* Retro Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 font-mono text-sm sm:text-base font-bold text-[#d1fae5] hover:text-[#00ff66] transition-colors group"
          >
            <span className="p-1.5 bg-[#13221b] border border-[#1d3c2e] text-[#00ff66] group-hover:border-[#00ff66] transition-colors">
              <Terminal className="w-4 h-4" />
            </span>
            <span className="tracking-widest">
              ADITYA<span className="text-[#00ff66]">.PATIL</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 font-mono text-xs">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-1.5 transition-all uppercase tracking-wider border ${
                    isActive
                      ? "bg-[#13221b] text-[#00ff66] border-[#00ff66] shadow-[0_0_8px_rgba(0,255,102,0.2)]"
                      : "border-transparent text-[#9ca3af] hover:text-[#00ff66] hover:border-[#1d3c2e] hover:bg-[#0f1914]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action: Theme Switcher & Mobile Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 text-[#34d399] hover:text-[#00ff66] border border-[#1d3c2e] hover:border-[#00ff66] bg-[#0c1410] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile Menu Overlay */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
