import React from "react";
import { Profile } from "@/types/profile";
import { Container } from "@/components/ui/Container";
import { HeroContent } from "./HeroContent";
import { HeroTerminalVisual } from "./HeroTerminalVisual";

interface HeroProps {
  profile: Profile;
}

export function Hero({ profile }: HeroProps) {
  return (
    <section className="relative pt-8 sm:pt-14 pb-12 sm:pb-20 border-b border-[#14231b] retro-grid scanlines">
      <Container size="full">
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
