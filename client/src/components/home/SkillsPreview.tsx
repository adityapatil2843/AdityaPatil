import React from "react";
import { ArrowRight } from "lucide-react";
import { SkillCategory } from "@/types/skill";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillCategoryCard } from "@/components/skills/SkillCategoryCard";
import { Button } from "@/components/ui/Button";

interface SkillsPreviewProps {
  skills: SkillCategory[];
}

export function SkillsPreview({ skills }: SkillsPreviewProps) {
  return (
    <section className="py-12 sm:py-20 border-b border-[var(--border-color)]">
      <Container size="full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <SectionHeading
            number="03"
            tag="TECHNICAL CAPABILITIES"
            title="CORE STACK & TOOLS"
            //subtitle="Programming languages, frameworks, AI libraries, and cloud infrastructure."
            className="mb-0 sm:mb-0"
          />

          <Button
            href="/skills"
            variant="outline"
            size="md"
            icon={<ArrowRight className="w-4 h-4" />}
            className="self-start sm:self-auto shrink-0"
          >
            EXPLORE
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.slice(0, 3).map((category) => (
            <SkillCategoryCard key={category.id} category={category} />
          ))}
        </div>
      </Container>
    </section>
  );
}
