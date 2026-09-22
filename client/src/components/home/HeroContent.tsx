import React from "react";
import { ArrowRight, Terminal, Mail, Sparkles } from "lucide-react";
import { Profile } from "@/types/profile";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

interface HeroContentProps {
  profile: Profile;
}

export function HeroContent({ profile }: HeroContentProps) {
  return (
    <div className="flex flex-col justify-center space-y-6 font-mono text-left">
      {/* Top Status & System Prompt */}
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="active" size="md">
          <span className="w-1.5 h-1.5 bg-[#00ff66] animate-pulse mr-1" />
          {profile.status}
        </Badge>
        <span className="text-xs text-[#34d399]/80 hidden sm:inline">
          // KERNEL: READY
        </span>
      </div>

      {/* Main Identity Heading */}
      <div className="space-y-2">
        <p className="text-xs sm:text-sm text-[#00ff66] tracking-widest uppercase flex items-center gap-1.5">
          <Terminal className="w-4 h-4 text-[#34d399]" />
          <span>INITIALIZING PROFILE:</span>
        </p>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#f3f4f6] uppercase">
          {profile.name}
        </h1>
        <div className="text-base sm:text-xl font-bold text-[#34d399] tracking-wide">
          {profile.role}
        </div>
      </div>

      {/* Headline / Summary */}
      <p className="text-sm sm:text-base text-[#9ca3af] leading-relaxed max-w-xl">
        {profile.headline}
      </p>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-3 pt-2">
        <Button
          href="/projects"
          variant="primary"
          size="lg"
          icon={<ArrowRight className="w-4 h-4" />}
        >
          EXPLORE PROJECTS
        </Button>

        <Button
          href="/contact"
          variant="secondary"
          size="lg"
          icon={<Mail className="w-4 h-4" />}
        >
          CONTACT ME
        </Button>
      </div>

      {/* Live availability note */}
      <div className="pt-2 text-xs text-[#6ee7b7]/80 flex items-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-[#00ff66] shrink-0" />
        <span>{profile.availability}</span>
      </div>
    </div>
  );
}
