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
      <div className="terminal-box p-8 text-center my-8">
        <Terminal className="w-8 h-8 text-[#34d399] mx-auto mb-3 opacity-60" />
        <h4 className="text-base font-mono font-bold text-[#f3f4f6] uppercase">
          NO_PROJECTS_FOUND
        </h4>
        <p className="text-xs font-mono text-[#9ca3af] mt-1 max-w-md mx-auto">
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
