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
      icon: <Cpu className="h-5 w-5 text-[var(--accent-green)]" />,
      desc: "Building retrieval-augmented generation pipelines, fine-tuning embedding models, and orchestrating autonomous agent workflows.",
    },
    {
      title: "Full-Stack Development",
      icon: <Code2 className="h-5 w-5 text-[var(--accent-green)]" />,
      desc: "Building modern React and Next.js interfaces with reliable Node.js, Express, and TypeScript backends.",
    },
    {
      title: "Performance & Reliability",
      icon: <Rocket className="h-5 w-5 text-[var(--accent-green)]" />,
      desc: "Improving database performance, implementing caching, using Docker, and building maintainable applications.",
    },
  ];

  return (
    <main className="py-10 sm:py-14 lg:py-16">
      <Container size="full">
        <div className="mx-auto w-full max-w-7xl">
          <SectionHeading
            number="01"
            tag="BIOGRAPHY"
            title="ABOUT ME"
            subtitle="My background, technical interests, and approach to building software."
          />

          {/* Main Content */}
          <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Biography */}
            <section className="min-w-0 space-y-5 lg:col-span-7">
              <div className="space-y-4 text-sm leading-7 sm:text-base">
                {profile.bio.map((paragraph, index) => (
                  <div
                    key={index}
                    className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-panel)] p-4 sm:p-5"
                  >
                    <p className="mb-2 text-xs font-medium text-[var(--text-muted)]">
                      {`ABOUT_${String(index + 1).padStart(2, "0")}`}
                    </p>

                    <p className="text-[var(--text-secondary)]">
                      {paragraph}
                    </p>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <Button
                  href="/projects"
                  variant="primary"
                  size="md"
                  icon={<ArrowRight className="h-4 w-4" />}
                >
                  VIEW PROJECTS
                </Button>

                <Button href="/contact" variant="secondary" size="md">
                  CONTACT ME
                </Button>
              </div>
            </section>

            {/* Profile & Details */}
            <aside className="min-w-0 space-y-6 lg:col-span-5">
              {/* Profile Card */}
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

              {/* Profile Information */}
              <TerminalWindow
                title="PROFILE"
                statusText="ACTIVE"
                bodyClassName="space-y-4 text-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border-color)] pb-3">
                  <span className="text-[var(--text-muted)]">Name</span>
                  <span className="text-right font-medium text-[var(--text-primary)]">
                    {profile.name}
                  </span>
                </div>

                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border-color)] pb-3">
                  <span className="text-[var(--text-muted)]">Role</span>
                  <span className="max-w-[65%] text-right font-medium text-[var(--text-primary)]">
                    {profile.role}
                  </span>
                </div>

                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border-color)] pb-3">
                  <span className="text-[var(--text-muted)]">Location</span>
                  <span className="text-right text-[var(--text-secondary)]">
                    {profile.location}
                  </span>
                </div>

                <div className="flex flex-wrap items-start justify-between gap-2">
                  <span className="text-[var(--text-muted)]">Status</span>
                  <span className="text-right text-[var(--accent-green)]">
                    {profile.status}
                  </span>
                </div>

                <div className="border-t border-[var(--border-color)] pt-4">
                  <p className="mb-3 text-xs font-medium text-[var(--text-muted)]">
                    FIND ME ONLINE
                  </p>

                  <SocialLinksList links={socialLinks} />
                </div>
              </TerminalWindow>

              {/* Engineering Philosophy */}
              <section className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-panel)] p-4 sm:p-5">
                <div className="mb-4 flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-[var(--accent-green)]" />

                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    Engineering Philosophy
                  </h3>
                </div>

                <ul className="space-y-3">
                  {profile.philosophy.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm leading-6 text-[var(--text-secondary)]"
                    >
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-green)]" />

                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </aside>
          </div>

          {/* Technical Focus Areas */}
          <section className="mt-12 border-t border-[var(--border-color)] pt-8 sm:mt-16 sm:pt-10">
            <div className="mb-6">
              <p className="mb-2 text-xs font-medium uppercase tracking-wider text-[var(--accent-green)]">
                WHAT I WORK ON
              </p>

              <h2 className="text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                Core Specializations
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--text-secondary)]">
                Areas I explore and use to build practical, reliable software.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {focusAreas.map((area, idx) => (
                <article
                  key={idx}
                  className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-panel)] p-5 transition-colors hover:border-[var(--accent-green)]/50"
                >
                  <div className="mb-3 flex items-center gap-3">
                    {area.icon}

                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                      {area.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-6 text-[var(--text-secondary)]">
                    {area.desc}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </Container>
    </main>
  );
}