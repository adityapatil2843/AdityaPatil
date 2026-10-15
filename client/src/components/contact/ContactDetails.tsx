import React from "react";
import { Mail, MapPin, Clock, MessageSquare } from "lucide-react";
import { Profile } from "@/types/profile";
import { SocialLink } from "@/types/social";
import { SocialLinksList } from "@/components/ui/SocialLinksList";

interface ContactDetailsProps {
  profile: Profile;
  socialLinks: SocialLink[];
}

export function ContactDetails({ profile, socialLinks }: ContactDetailsProps) {
  return (
    <div className="space-y-6 font-mono">
      {/* Overview */}
      <div className="terminal-box p-5 sm:p-6 border border-[var(--border-color)]">
        <h3 className="text-sm font-bold text-[var(--text-primary)] tracking-wider uppercase mb-3 flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-[var(--accent-green)]" />
          COMMUNICATION_CHANNELS
        </h3>
        <p className="text-xs text-[var(--text-muted)] leading-relaxed mb-4">
          I am actively exploring AI engineering roles, high-throughput software architecture challenges, and open-source collaborations.
        </p>

        <div className="space-y-3 text-xs">
          {/* Direct Email */}
          <div className="flex items-center gap-3 p-2.5 bg-[var(--bg-secondary)] border border-[var(--border-color)]">
            <Mail className="w-4 h-4 text-[var(--accent-green)] shrink-0" />
            <div className="truncate">
              <span className="text-[10px] text-[var(--text-muted)] block">PRIMARY_EMAIL</span>
              <a
                href={`mailto:${profile.email}`}
                className="text-[var(--text-primary)] hover:text-[var(--accent-green)] font-semibold underline-offset-2 hover:underline"
              >
                {profile.email}
              </a>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center gap-3 p-2.5 bg-[var(--bg-secondary)] border border-[var(--border-color)]">
            <MapPin className="w-4 h-4 text-[#0284c7] dark:text-[#22d3ee] shrink-0" />
            <div>
              <span className="text-[10px] text-[var(--text-muted)] block">GEOGRAPHY</span>
              <span className="text-[var(--text-primary)] font-semibold">{profile.location}</span>
            </div>
          </div>

          {/* Response Latency */}
          <div className="flex items-center gap-3 p-2.5 bg-[var(--bg-secondary)] border border-[var(--border-color)]">
            <Clock className="w-4 h-4 text-[#b45309] dark:text-[#fbbf24] shrink-0" />
            <div>
              <span className="text-[10px] text-[var(--text-muted)] block">EXPECTED_LATENCY</span>
              <span className="text-[var(--text-primary)] font-semibold">&lt; 24 Hours</span>
            </div>
          </div>
        </div>
      </div>

      {/* Social Network Node Links */}
      <div className="terminal-box p-5 sm:p-6 border border-[var(--border-color)]">
        <h4 className="text-xs font-bold text-[var(--text-primary)] tracking-wider uppercase mb-3">
          {"//"} SOCIAL_PROFILES
        </h4>
        <SocialLinksList links={socialLinks} showLabels={true} />
      </div>
    </div>
  );
}
