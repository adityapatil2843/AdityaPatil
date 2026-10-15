import Image from "next/image";
import { Profile } from "@/types/profile";
import { Container } from "@/components/ui/Container";
import { HeroContent } from "./HeroContent";
import { HeroTerminalVisual } from "./HeroTerminalVisual";

interface HeroProps {
  profile: Profile;
}

export function Hero({ profile }: HeroProps) {
  return (
    <section className="relative pt-8 sm:pt-14 pb-12 sm:pb-20 border-b border-[var(--border-color)] retro-grid scanlines overflow-hidden">
      {/* Background Anime Image (Itachi Sharingan) */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none flex items-center justify-center overflow-hidden">
        <div className="relative w-full h-full opacity-15 mix-blend-multiply dark:opacity-35 dark:mix-blend-screen scale-105 transition-opacity">
          <Image
            src="/anime/redmoon.gif"
            alt="Itachi Sharingan background"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        {/* Soft radial and linear vignettes so edges melt seamlessly into background */}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-transparent to-[var(--bg-primary)]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg-primary)]/70 via-transparent to-[var(--bg-primary)]/70" />
      </div>

      <Container size="full" className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Typography & CTAs (7 Cols) */}
          <div className="lg:col-span-7">
            <HeroContent profile={profile} />
          </div>

          {/* Right Column: 90s Interactive Terminal (5 Cols) */}
          <div className="lg:col-span-5 w-full">
            <HeroTerminalVisual welcomeLines={profile.terminalWelcome} />
          </div>
        </div>
      </Container>
    </section>
  );
}
