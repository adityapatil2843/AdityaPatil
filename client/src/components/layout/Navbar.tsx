"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/lib/constants";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { MobileMenu } from "./MobileMenu";
import { GlowBorder } from "@/components/ui/GlowBorder";
import {
  Terminal,
  Home,
  User,
  FolderGit2,
  FileText,
  Mail,
  Sparkles,
  Menu,
  Code2,        // Skill
  Briefcase,         // Me / About Me
  LayoutDashboard,     // Summary / Resume
  Send   

} from "lucide-react";

const getLinkIcon = (name: string) => {
  const iconClass = "w-4 h-4";

  switch (name.toLowerCase()) {
    case "home":
      return <Home className={iconClass} />;
    case "projects":
      return <FolderGit2 className={iconClass} />;
    case "about":
      return <User className={iconClass} />;
    
    case "skills":
      return <Code2 className={iconClass} />;
    
    case "experience":
      return <Briefcase className={iconClass} />;
    
    case "contact":
        return <Send className={iconClass} />;
    default:
      return <Sparkles className={iconClass} />;
  }
};

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the mobile menu after navigating to another page.
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Prevent background scrolling while the mobile menu is open.
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full px-3 sm:px-6 py-3">
        {/* Ambient glow: independent of the hero GIF */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2
          h-24 w-[min(900px,95vw)] bg-purple-600/[0.09] blur-[65px]"
        />

        <GlowBorder
          className={`mx-auto rounded-full transition-all duration-500 ${
            isScrolled
              ? "w-full max-w-[760px] shadow-[0_12px_45px_rgba(0,0,0,0.25)]"
              : "w-full max-w-[960px]"
          }`}
          contentClassName={`rounded-full border border-white/[0.08] ${
            isScrolled
              ? "bg-[#09090f]/95 backdrop-blur-2xl"
              : "bg-[#09090f]/80 backdrop-blur-xl"
          }`}
          padding="1.5px"
        >
          <div className="relative flex min-w-0 items-center justify-between gap-2 px-3 sm:px-5 py-3">
            {/* Logo: never disappears on mobile */}
            <Link
              href="/"
              aria-label="Aditya Patil - Home"
              className="group/logo flex shrink-0 items-center gap-2.5 text-white"
            >
              <span className="relative flex items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/10 p-2 transition-transform duration-300 group-hover/logo:scale-110">
                <Terminal className="h-4 w-4 text-purple-400" />
              </span>

              <span
                className={`hidden sm:inline-block overflow-hidden whitespace-nowrap font-sans text-sm font-black tracking-wider transition-all duration-300 ${
                  isScrolled ? "max-w-0 opacity-0" : "max-w-40 opacity-100"
                }`}
              >
                ADITYA
                <span className="text-purple-400">.PATIL</span>
              </span>
            </Link>

            {/* Desktop navigation only.
                Labels become icons after scrolling. */}
            <nav
              aria-label="Main navigation"
              className="hidden lg:flex min-w-0 items-center gap-1 font-mono text-xs"
            >
              {NAV_LINKS.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(`${link.href}/`));

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    title={isScrolled ? link.name : undefined}
                    aria-label={link.name}
                    aria-current={isActive ? "page" : undefined}
                    className={`group/nav relative flex shrink-0 items-center justify-center gap-2 rounded-full border font-semibold transition-all duration-300 active:scale-95 ${
                      isScrolled
                        ? "h-10 w-10 p-0 hover:scale-105"
                        : "px-3 py-2 hover:scale-[1.03]"
                    } ${
                      isActive
                        ? "border-purple-400/40 bg-purple-500/15 text-white"
                        : "border-transparent text-white/60 hover:border-white/10 hover:bg-white/[0.06] hover:text-white"
                    }`}
                  >
                    <span
                      className={`flex shrink-0 items-center justify-center ${
                        isActive
                          ? "text-purple-400"
                          : "text-white/60 group-hover/nav:text-purple-300"
                      }`}
                    >
                      {getLinkIcon(link.name)}
                    </span>

                    <span
                      className={`overflow-hidden whitespace-nowrap transition-all duration-300 ${
                        isScrolled
                          ? "hidden max-w-0 opacity-0"
                          : "max-w-28 opacity-100"
                      }`}
                    >
                      {link.name}
                    </span>

                    {isActive && (
                      <span className="absolute -bottom-px left-1/2 h-0.5 w-3 -translate-x-1/2 rounded-full bg-purple-400 shadow-[0_0_8px_rgba(168,85,247,0.9)]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Actions always remain visible */}
            <div className="flex shrink-0 items-center gap-2">
              <ThemeToggle />

              {/* Accessible mobile/tablet menu trigger */}
              <GlowBorder
                className="rounded-full lg:hidden"
                contentClassName="rounded-full bg-[#101019]"
                padding="1px"
                hover
              >
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  aria-label="Open navigation menu"
                  aria-expanded={mobileMenuOpen}
                  aria-controls="mobile-navigation"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-purple-500/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                >
                  <Menu className="h-5 w-5" />
                </button>
              </GlowBorder>
            </div>
          </div>
        </GlowBorder>
      </header>

      {/* Existing mobile overlay */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
