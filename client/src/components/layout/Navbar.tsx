"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Terminal } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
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
            ? "bg-[var(--bg-primary)]/90 backdrop-blur-md border-[var(--border-color)] shadow-md shadow-black/10 dark:shadow-black/40"
            : "bg-[var(--bg-primary)] border-[var(--border-color)]"
        }`}
      >
        <Container size="full" className="flex items-center justify-between h-14 sm:h-16">
          {/* Retro Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 font-mono text-sm sm:text-base font-bold text-[var(--text-primary)] hover:text-[var(--accent-green)] transition-colors group"
          >
            <span className="p-1.5 bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--accent-green)] group-hover:border-[var(--accent-green)] transition-colors">
              <Terminal className="w-4 h-4" />
            </span>
            <span className="tracking-widest">
              ADITYA<span className="text-[var(--accent-green)]">.PATIL</span>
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
                  className={`px-3 py-1.5 transition-all uppercase tracking-wider border rounded-xl ${
                    isActive
                      ? "bg-[var(--bg-secondary)] text-[var(--accent-green)] border-[var(--accent-green)] shadow-sm font-semibold"
                      : "border-transparent text-[var(--text-muted)] hover:text-[var(--accent-green)] hover:border-[var(--border-color)] hover:bg-[var(--bg-secondary)]"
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
              className="lg:hidden p-2 text-[var(--text-secondary)] hover:text-[var(--accent-green)] border border-[var(--border-color)] hover:border-[var(--accent-green)] bg-[var(--bg-secondary)] hover:bg-[var(--bg-panel)] cursor-pointer"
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
