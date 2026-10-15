import React from "react";
import { Project } from "@/types/project";
import { ProjectCard } from "./ProjectCard";
import { Terminal } from "lucide-react";

interface ProjectGridProps {
  projects: Project[];
}

export function ProjectGrid({ projects }: ProjectGridProps) {
  if (projects.length === 0) {
    return (
      <div className="terminal-box p-8 text-center my-8 border border-[var(--border-color)]">
        <Terminal className="w-8 h-8 text-[var(--accent-green)] mx-auto mb-3 opacity-60" />
        <h4 className="text-base font-mono font-bold text-[var(--text-primary)] uppercase">
          NO_PROJECTS_FOUND
        </h4>
        <p className="text-xs font-mono text-[var(--text-muted)] mt-1 max-w-md mx-auto">
          Query returned 0 records matching the selected parameters. Try selecting another filter.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
