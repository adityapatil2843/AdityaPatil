import { Metadata } from "next";
import { getProfile, getSocialLinks } from "@/services/portfolioService";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { SocialLinksList } from "@/components/ui/SocialLinksList";
import { Button } from "@/components/ui/Button";
import ProfileCardWrapper from "@/components/ui/ProfileCardWrapper";
import {
  Terminal,
  CheckCircle2,
  Cpu,
  Code2,
  Rocket,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Aditya Patil's software engineering background, artificial intelligence focus, and technical philosophy.",
};

export default async function AboutPage() {
  const profile = await getProfile();
  const socialLinks = await getSocialLinks();

  const focusAreas = [
    {
      title: "AI & Machine Learning",
      icon: <Cpu className="w-4 h-4 text-[var(--accent-green)]" />,
      desc: "Building retrieval-augmented generation pipelines, fine-tuning embedding models, and orchestrating autonomous agent workflows.",
    },
    {
      title: "Full-Stack Web Systems",
      icon: <Code2 className="w-4 h-4 text-sky-600 dark:text-[#22d3ee]" />,
      desc: "Architecting high-throughput React/Next.js frontends and resilient Node.js / Express microservices with strict TypeScript typing.",
    },
    {
      title: "Performance & Reliability",
      icon: <Rocket className="w-4 h-4 text-amber-600 dark:text-[#fbbf24]" />,
      desc: "Optimizing database queries, caching strategies with Redis, containerizing with Docker, and enforcing zero-bloat principles.",
    },
  ];

  return (
    <div className="py-10 sm:py-16">
      <Container size="full">
        <SectionHeading
          number="01"
          tag="BIOGRAPHY"
          title="ABOUT THE ENGINEER"
          subtitle="Background, engineering ethos, and core problem-solving focus."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Main Biography Content */}
          <div className="lg:col-span-7 space-y-6 font-mono text-sm sm:text-base leading-relaxed">
            {profile.bio.map((paragraph, index) => (
              <div
                key={index}
                className="p-4 sm:p-5 bg-[var(--bg-panel)] border border-[var(--border-color)]"
              >
                <div className="text-xs text-[var(--accent-green)] mb-2 font-bold">
                  {`// SECTION_0${index + 1}`}
                </div>

                <p className="text-[var(--text-secondary)]">{paragraph}</p>
              </div>
            ))}

            <div className="pt-2 flex flex-wrap gap-3">
              <Button
                href="/projects"
                variant="primary"
                size="md"
                icon={<ArrowRight className="w-4 h-4" />}
              >
                VIEW ENGINEERING WORK
              </Button>

              <Button
                href="/contact"
                variant="secondary"
                size="md"
              >
                GET IN TOUCH
              </Button>
            </div>
          </div>

          {/* Right Column: Profile Card, Identity & Philosophy */}
          <div className="lg:col-span-5 space-y-6">
            {/* Interactive Profile Card */}
            <div className="flex justify-center">
              <ProfileCardWrapper
                name={profile.name}
                title={profile.role}
                handle="adityapatil"
                status={profile.status}
                avatarUrl="/images/aditya.png"
                miniAvatarUrl="/images/aditya.png"
                holo={0.8}
                glare={0.5}
                tiltStrength={12}
                parallax={8}
                radius={16}
                enableTilt
                intro
                showUserInfo
              />
            </div>

            {/* System Profile Spec */}
            <TerminalWindow
              title="DEV_PROFILE.SPEC"
              statusText="ACTIVE"
              bodyClassName="space-y-3 font-mono text-xs"
            >
              <div className="flex items-center justify-between pb-2 border-b border-[var(--border-color)]">
                <span className="text-[var(--text-muted)] font-medium">NAME:</span>
                <span className="text-[var(--text-primary)] font-bold">
                  {profile.name}
                </span>
              </div>

              <div className="flex items-center justify-between pb-2 border-b border-[var(--border-color)]">
                <span className="text-[var(--text-muted)] font-medium">ROLE:</span>
                <span className="text-[var(--accent-green)] font-semibold">
                  {profile.role}
                </span>
              </div>

              <div className="flex items-center justify-between pb-2 border-b border-[var(--border-color)]">
                <span className="text-[var(--text-muted)] font-medium">LOCATION:</span>
                <span className="text-[var(--text-secondary)]">
                  {profile.location}
                </span>
              </div>

              <div className="flex items-center justify-between pb-2 border-b border-[var(--border-color)]">
                <span className="text-[var(--text-muted)] font-medium">STATUS:</span>
                <span className="text-[var(--accent-green)] font-semibold">
                  {profile.status}
                </span>
              </div>

              <div className="pt-2">
                <span className="text-[var(--text-muted)] block mb-2 font-medium">
                  NETWORK_NODES:
                </span>

                <SocialLinksList links={socialLinks} />
              </div>
            </TerminalWindow>

            {/* Engineering Philosophy */}
            <div className="terminal-box p-5 border border-[var(--border-color)]">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[var(--accent-green)] uppercase mb-4 pb-2 border-b border-[var(--border-color)]">
                <Terminal className="w-4 h-4 text-[var(--accent-green)]" />
                <span>ENGINEERING PHILOSOPHY</span>
              </div>

              <ul className="space-y-3 font-mono text-xs text-[var(--text-secondary)]">
                {profile.philosophy.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[var(--accent-green)] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Technical Focus Areas */}
        <div className="pt-8 border-t border-[var(--border-color)]">
          <h3 className="text-sm font-mono font-bold tracking-wider text-[var(--text-primary)] uppercase mb-6 flex items-center gap-2">
            <span className="text-[var(--accent-green)]">{">"}</span>
            <span>CORE_SPECIALIZATIONS</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {focusAreas.map((area, idx) => (
              <div
                key={idx}
                className="terminal-box p-5 border border-[var(--border-color)] space-y-2"
              >
                <div className="flex items-center gap-2">
                  {area.icon}

                  <h4 className="text-xs font-mono font-bold text-[var(--text-primary)] uppercase">
                    {area.title}
                  </h4>
                </div>

                <p className="text-xs font-mono text-[var(--text-muted)] leading-relaxed">
                  {area.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}