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
    <div className="flex flex-wrap gap-2 items-center mb-8 pb-4 border-b border-[#14231b]">
      <span className="text-xs font-mono text-[#34d399]/70 uppercase mr-2">
        FILTER:
      </span>
      {CATEGORIES.map((cat) => {
        const isSelected = currentCategory === cat.value;
        const count =
          cat.value === "ALL"
            ? Object.values(counts).reduce((a, b) => a + b, 0)
            : counts[cat.value] || 0;

        return (
          <button
            key={cat.value}
            onClick={() => onSelectCategory(cat.value)}
            className={cn(
              "text-xs font-mono px-3 py-1.5 border transition-all cursor-pointer select-none",
              isSelected
                ? "bg-[#13221b] text-[#00ff66] border-[#00ff66] shadow-[0_0_8px_rgba(0,255,102,0.2)] font-semibold"
                : "bg-[#090d0b] text-[#9ca3af] border-[#1d3c2e] hover:border-[#34d399] hover:text-[#e5e7eb]"
            )}
          >
            {cat.label} <span className="opacity-60 text-[10px]">({count})</span>
          </button>
        );
      })}
    </div>
  );
}
