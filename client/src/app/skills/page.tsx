import { Metadata } from "next";
import { getSkills } from "@/services/portfolioService";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillCategoryCard } from "@/components/skills/SkillCategoryCard";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { Terminal, Shield, Cpu } from "lucide-react";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Technical competencies, programming languages, AI tools, and full-stack frameworks mastered by Aditya Patil.",
};

export default async function SkillsPage() {
  const skills = await getSkills();

  return (
    <div className="py-10 sm:py-16">
      <Container size="full">
        <SectionHeading
          number="04"
          tag="COMPETENCY MATRIX"
          title="TECHNICAL SKILLS & TOOLS"
          subtitle="A structured breakdown of my technical stack across languages, frameworks, AI, and DevOps."
        />

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {skills.map((cat) => (
            <SkillCategoryCard key={cat.id} category={cat} />
          ))}
        </div>

        {/* Technical Principles & Methodologies */}
        <div className="pt-8 border-t border-[var(--border-color)]">
          <TerminalWindow
            title="ENGINEERING_STANDARDS.DOC"
            statusText="VERIFIED"
            bodyClassName="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs"
          >
            <div className="space-y-2 p-3 bg-[var(--bg-secondary)] border border-[var(--border-color)]">
              <div className="flex items-center gap-2 text-[var(--accent-green)] font-bold">
                <Terminal className="w-4 h-4" />
                <span>CODE QUALITY</span>
              </div>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                Strict TypeScript type safety, modular component decomposition, automated linting, and comprehensive test patterns.
              </p>
            </div>

            <div className="space-y-2 p-3 bg-[var(--bg-secondary)] border border-[var(--border-color)]">
              <div className="flex items-center gap-2 text-[#0284c7] dark:text-[#22d3ee] font-bold">
                <Cpu className="w-4 h-4" />
                <span>SYSTEM SPEED</span>
              </div>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                Server-side rendering, sub-100ms API response targets, Redis caching layers, and minimal client JavaScript payload sizes.
              </p>
            </div>

            <div className="space-y-2 p-3 bg-[var(--bg-secondary)] border border-[var(--border-color)]">
              <div className="flex items-center gap-2 text-[#b45309] dark:text-[#fbbf24] font-bold">
                <Shield className="w-4 h-4" />
                <span>SECURITY MINDSET</span>
              </div>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                Input sanitization, secure JWT/OTP session handling, least-privilege role boundaries, and environment secret protection.
              </p>
            </div>
          </TerminalWindow>
        </div>
      </Container>
    </div>
  );
}
