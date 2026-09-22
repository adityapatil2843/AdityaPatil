"use client";

import React, { useState } from "react";
import { Project, ProjectCategory } from "@/types/project";
import { ProjectFilter } from "@/components/projects/ProjectFilter";
import { ProjectGrid } from "@/components/projects/ProjectGrid";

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
    </div>
  );
}
