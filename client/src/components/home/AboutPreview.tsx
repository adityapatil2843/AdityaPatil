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
    <section className="py-12 sm:py-20 border-b border-[var(--border-color)]">
      <Container size="full">
        <SectionHeading
          number="01"
          tag="BIOGRAPHY & PHILOSOPHY"
          title="ENGINEERING OVERVIEW"
          subtitle="A summary of my background, problem-solving mindset, and software principles."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Bio Text (7 cols) */}
          <div className="lg:col-span-7 space-y-4 font-mono text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
            {profile.bio.slice(0, 2).map((paragraph, idx) => (
              <p key={idx} className="text-[var(--text-secondary)]">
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
            <div className="terminal-box p-5 sm:p-6 border border-[var(--border-color)]">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[var(--accent-green)] uppercase mb-4 pb-2 border-b border-[var(--border-color)]">
                <Terminal className="w-4 h-4 text-[var(--accent-green)]" />
                <span>CORE_ENGINEERING_PILLARS</span>
              </div>

              <ul className="space-y-3 font-mono text-xs text-[var(--text-secondary)]">
                {profile.philosophy.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[var(--accent-green)] shrink-0 mt-0.5" />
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
