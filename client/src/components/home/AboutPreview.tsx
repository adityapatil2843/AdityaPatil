import React from "react";
import { ArrowRight, Terminal, CheckCircle2 } from "lucide-react";
import { Profile } from "@/types/profile";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

interface AboutPreviewProps {
  profile: Profile;
}

export function AboutPreview({ profile }: AboutPreviewProps) {
  return (
    <section className="py-12 sm:py-20 border-b border-[#14231b]">
      <Container size="full">
        <SectionHeading
          number="01"
          tag="BIOGRAPHY & PHILOSOPHY"
          title="ENGINEERING OVERVIEW"
          subtitle="A summary of my background, problem-solving mindset, and software principles."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Bio Text (7 cols) */}
          <div className="lg:col-span-7 space-y-4 font-mono text-sm sm:text-base text-[#9ca3af] leading-relaxed">
            {profile.bio.slice(0, 2).map((paragraph, idx) => (
              <p key={idx} className="text-[#a7f3d0]">
                {paragraph}
              </p>
            ))}

            <div className="pt-2">
              <Button
                href="/about"
                variant="secondary"
                size="md"
                icon={<ArrowRight className="w-4 h-4" />}
              >
                READ FULL BIOGRAPHY
              </Button>
            </div>
          </div>

          {/* Philosophy & Architecture Pillars (5 cols) */}
          <div className="lg:col-span-5">
            <div className="terminal-box bg-[#0c1410] p-5 sm:p-6 border border-[#1d3c2e]">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#00ff66] uppercase mb-4 pb-2 border-b border-[#14231b]">
                <Terminal className="w-4 h-4 text-[#34d399]" />
                <span>CORE_ENGINEERING_PILLARS</span>
              </div>

              <ul className="space-y-3 font-mono text-xs text-[#a7f3d0]">
                {profile.philosophy.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#00ff66] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
