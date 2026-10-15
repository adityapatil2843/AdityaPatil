"use client";

import React from "react";
import { ProjectCategory } from "@/types/project";
import { cn } from "@/lib/utils";

interface ProjectFilterProps {
  currentCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  counts: Record<string, number>;
}

const CATEGORIES: { label: string; value: ProjectCategory }[] = [
  { label: "ALL", value: "ALL" },
  { label: "AI / ML", value: "AI" },
  { label: "WEB APPS", value: "WEB" },
  { label: "SYSTEMS / CLI", value: "SYSTEMS" },
  { label: "DATA & PIPELINES", value: "DATA" },
];

export function ProjectFilter({
  currentCategory,
  onSelectCategory,
  counts,
}: ProjectFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 items-center mb-8 pb-4 border-b border-[var(--border-color)]">
      <span className="text-xs font-mono text-[var(--text-muted)] uppercase mr-2 font-bold">
        FILTER:
      </span>
      {CATEGORIES.filter((cat) => cat.value === "ALL" || (counts[cat.value] && counts[cat.value] > 0)).map((cat) => {
        const isSelected = currentCategory === cat.value;
        const count =
          cat.value === "ALL"
            ? Object.values(counts).reduce((a, b) => a + b, 0)
            : counts[cat.value] || 0;

        return (
          <button
            key={cat.value}
            type="button"
            onClick={() => onSelectCategory(cat.value)}
            className={cn(
              "text-xs font-mono px-3 py-1.5 border transition-all cursor-pointer select-none",
              isSelected
                ? "bg-[var(--bg-secondary)] text-[var(--accent-green)] border-[var(--accent-green)] shadow-xs font-semibold"
                : "bg-[var(--bg-panel)] text-[var(--text-muted)] border-[var(--border-color)] hover:border-[var(--accent-green)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
            )}
          >
            {cat.label} <span className="opacity-70 text-[10px]">({count})</span>
          </button>
        );
      })}
    </div>
  );
}
