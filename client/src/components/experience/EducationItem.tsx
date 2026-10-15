import React from "react";
import { GraduationCap, MapPin, Award } from "lucide-react";
import { Education } from "@/types/education";
import { Badge } from "@/components/ui/Badge";

interface EducationItemProps {
  item: Education;
}

export function EducationItem({ item }: EducationItemProps) {
  return (
    <div className="terminal-box p-5 sm:p-6 border border-[var(--border-color)] hover:border-[var(--accent-green)] transition-all">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 text-xs font-mono text-[var(--accent-green)]">
          <GraduationCap className="w-4 h-4" />
          <span className="font-semibold">
            {item.startYear} — {item.endYear}
          </span>
        </div>

        {item.grade && (
          <Badge variant="cyan" size="sm">
            <Award className="w-3 h-3 mr-1" />
            {item.grade}
          </Badge>
        )}
      </div>

      <h3 className="text-base sm:text-lg font-mono font-bold text-[var(--text-primary)]">
        {item.degree}
      </h3>

      <div className="text-xs font-mono text-[var(--accent-green)] font-medium mt-0.5">
        {item.field}
      </div>

      <div className="flex items-start gap-2 text-xs font-mono text-[var(--text-muted)] mt-2 mb-4">
        <span>{item.institution}</span>
        <span className="text-[var(--border-color)]">|</span>
        <span className="flex items-center gap-1 text-[var(--text-secondary)]">
          <MapPin className="w-3.5 h-3.5 shrink-0" />
          {item.location}
        </span>
      </div>

      {item.highlights && item.highlights.length > 0 && (
        <ul className="space-y-1.5 text-xs font-mono text-[var(--text-secondary)] pt-3 border-t border-[var(--border-color)]">
          {item.highlights.map((highlight, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="text-[var(--accent-green)] mt-0.5 font-bold">
                {">"}
              </span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
