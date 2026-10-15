"use client";

import React, { useState } from "react";
import { Project, ProjectCategory } from "@/types/project";
import { ProjectFilter } from "@/components/projects/ProjectFilter";
import { ProjectGrid } from "@/components/projects/ProjectGrid";

import { Button } from "@/components/ui/Button";
import { ExternalLink } from "lucide-react";

interface ProjectsClientProps {
  initialProjects: Project[];
}

export function ProjectsClient({ initialProjects }: ProjectsClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("ALL");

  // Calculate category counts
  const counts = initialProjects.reduce<Record<string, number>>((acc, proj) => {
    acc[proj.category] = (acc[proj.category] || 0) + 1;
    return acc;
  }, {});

  const filteredProjects =
    selectedCategory === "ALL"
      ? initialProjects
      : initialProjects.filter((p) => p.category === selectedCategory);

  return (
    <div>
      <ProjectFilter
        currentCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        counts={counts}
      />
      <ProjectGrid projects={filteredProjects} />

      {/* GitHub Repository Redirection Banner */}
      <div className="mt-14 p-6 sm:p-8 terminal-box border border-[var(--border-color)] bg-[var(--bg-secondary)] flex flex-col sm:flex-row items-center justify-between gap-6 transition-all hover:border-[var(--border-bright)]">
        <div className="space-y-1.5 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2 text-xs font-mono text-[var(--accent-green)] font-bold">
            <span className="w-2 h-2 bg-[var(--accent-green)] animate-pulse" />
            <span>{"//"} GITHUB_ARCHIVE_REDIRECT</span>
          </div>
          <h3 className="text-base sm:text-lg font-mono font-bold text-[var(--text-primary)]">
            Explore Full Codebase & Repositories on GitHub
          </h3>
          <p className="text-xs font-mono text-[var(--text-muted)] max-w-xl">
            Want to see all 25+ open-source repositories, algorithms, experimental branches, and commit activity? View the full profile directly on GitHub.
          </p>
        </div>

        <Button
          href="https://github.com/adityapatil2843"
          external={true}
          variant="primary"
          size="md"
          icon={<ExternalLink className="w-4 h-4" />}
          className="shrink-0 w-full sm:w-auto"
        >
          OPEN GITHUB PROFILE
        </Button>
      </div>
    </div>
  );
}
