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
      <div className="terminal-box bg-[#0c1410] p-5 sm:p-6 border border-[#1d3c2e]">
        <h3 className="text-sm font-bold text-[#d1fae5] tracking-wider uppercase mb-3 flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-[#00ff66]" />
          COMMUNICATION_CHANNELS
        </h3>
        <p className="text-xs text-[#9ca3af] leading-relaxed mb-4">
          I am actively exploring AI engineering roles, high-throughput software architecture challenges, and open-source collaborations.
        </p>

        <div className="space-y-3 text-xs">
          {/* Direct Email */}
          <div className="flex items-center gap-3 p-2.5 bg-[#090d0b] border border-[#1d3c2e]">
            <Mail className="w-4 h-4 text-[#00ff66] shrink-0" />
            <div className="truncate">
              <span className="text-[10px] text-[#34d399]/70 block">PRIMARY_EMAIL</span>
              <a
                href={`mailto:${profile.email}`}
                className="text-[#f3f4f6] hover:text-[#00ff66] font-semibold underline-offset-2 hover:underline"
              >
                {profile.email}
              </a>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center gap-3 p-2.5 bg-[#090d0b] border border-[#1d3c2e]">
            <MapPin className="w-4 h-4 text-[#22d3ee] shrink-0" />
            <div>
              <span className="text-[10px] text-[#34d399]/70 block">GEOGRAPHY</span>
              <span className="text-[#f3f4f6] font-semibold">{profile.location}</span>
            </div>
          </div>

          {/* Response Latency */}
          <div className="flex items-center gap-3 p-2.5 bg-[#090d0b] border border-[#1d3c2e]">
            <Clock className="w-4 h-4 text-[#fbbf24] shrink-0" />
            <div>
              <span className="text-[10px] text-[#34d399]/70 block">EXPECTED_LATENCY</span>
              <span className="text-[#f3f4f6] font-semibold">&lt; 24 Hours</span>
            </div>
          </div>
        </div>
      </div>

      {/* Social Network Node Links */}
      <div className="terminal-box bg-[#0c1410] p-5 sm:p-6 border border-[#1d3c2e]">
        <h4 className="text-xs font-bold text-[#d1fae5] tracking-wider uppercase mb-3">
          // SOCIAL_PROFILES
        </h4>
        <SocialLinksList links={socialLinks} showLabels={true} />
      </div>
    </div>
  );
}
