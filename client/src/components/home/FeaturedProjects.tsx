import React from "react";
import { ArrowRight } from "lucide-react";
import { Project } from "@/types/project";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { Button } from "@/components/ui/Button";

interface FeaturedProjectsProps {
  projects: Project[];
}

export function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  return (
    <section className="py-12 sm:py-20 border-b border-[#14231b]">
      <Container size="full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <SectionHeading
            number="02"
            tag="FEATURED WORK"
            title="SELECTED PROJECTS"
            subtitle="Engineered software systems, AI pipelines, and high-performance digital products."
            className="mb-0 sm:mb-0"
          />

          <Button
            href="/projects"
            variant="outline"
            size="md"
            icon={<ArrowRight className="w-4 h-4" />}
            className="self-start sm:self-auto shrink-0"
          >
            VIEW ALL ({projects.length}+)
          </Button>
        </div>

        <ProjectGrid projects={projects.slice(0, 3)} />
      </Container>
    </section>
  );
}
