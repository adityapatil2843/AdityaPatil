import React from "react";
import { Mail, ArrowRight, Terminal } from "lucide-react";
import { Profile } from "@/types/profile";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

interface ContactCTAProps {
  profile: Profile;
}

export function ContactCTA({ profile }: ContactCTAProps) {
  return (
    <section className="py-12 sm:py-20 retro-grid">
      <Container size="full">
        <div className="terminal-box border border-[var(--border-color)] p-8 sm:p-12 text-center relative overflow-hidden">
          {/* Subtle phosphor glow corner */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--accent-green)]/10 blur-2xl rounded-full pointer-events-none" />

          <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--accent-green)] bg-[var(--bg-secondary)] px-3 py-1 border border-[var(--border-color)] mb-4">
            <Terminal className="w-3.5 h-3.5" />
            <span>DISPATCH TRANSMISSION</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-mono font-bold text-[var(--text-primary)] uppercase max-w-2xl mx-auto mb-4">
            LET&apos;S BUILD INTELLIGENT SOFTWARE TOGETHER
          </h2>

          <p className="text-sm font-mono text-[var(--text-muted)] max-w-xl mx-auto mb-8 leading-relaxed">
            Interested in AI development, scalable software architecture, or engineering leadership? My inbox is always open.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              icon={<Mail className="w-4 h-4" />}
            >
              INITIALIZE CONTACT
            </Button>

<Button
  href="https://mail.google.com/mail/?view=cm&fs=1&to=adityapatil2843@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
  variant="secondary"
  size="lg"
  icon={<ArrowRight className="w-4 h-4" />}
>
  DIRECT EMAIL
</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
