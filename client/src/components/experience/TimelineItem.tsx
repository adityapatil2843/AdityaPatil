"use client";

import React from "react";
import { Calendar, Briefcase, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Experience, ExperienceItem } from "@/types/experience";
import { experienceData } from "@/data/experience";

export interface TimelineItemProps {
  item: ExperienceItem;
}

export function TimelineItem({ item }: TimelineItemProps) {
  return (
    <div className="relative pl-6 sm:pl-8 pb-10 border-l border-[var(--border-color)] last:border-l-transparent last:pb-0 group">
      {/* Retro Timeline Node / Terminal Pin */}
      <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-none bg-[var(--bg-panel)] border-2 border-[var(--accent-green)] group-hover:shadow-[0_0_8px_var(--accent-glow)] flex items-center justify-center transition-all">
        <div className="w-1.5 h-1.5 bg-[var(--accent-green)]" />
      </div>

      {/* Experience Terminal Card */}
      <div className="terminal-box p-5 sm:p-6 border border-[var(--border-color)] hover:border-[var(--accent-green)] transition-all">
        {/* Header with Dates and Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 text-xs font-mono text-[var(--accent-green)]">
            <Calendar className="w-3.5 h-3.5 text-[var(--accent-green)]" />
            <span className="font-semibold">
              {item.startDate} — {item.endDate}
            </span>
          </div>

          {item.current ? (
            <Badge variant="active" size="sm">
              CURRENT
            </Badge>
          ) : (
            <span className="text-[10px] font-mono text-[var(--text-muted)] border border-[var(--border-color)] px-2 py-1">
              COMPLETED
            </span>
          )}
        </div>

        {/* Role */}
        <h3 className="text-lg sm:text-xl font-mono font-bold text-[var(--text-primary)]">
          {item.role}
        </h3>

        {/* Company, Location, and Employment Type */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs font-mono text-[var(--accent-green)] font-medium mt-1 mb-3">
          <span className="font-semibold text-[var(--text-primary)] flex items-center gap-1.5">
            <Briefcase className="w-3.5 h-3.5 text-[var(--accent-green)]" />
            <span>{item.company}</span>
          </span>
          {item.location && (
            <>
              <span className="text-[var(--border-color)]">|</span>
              <span className="flex items-center gap-1 text-[var(--text-muted)]">
                <MapPin className="w-3.5 h-3.5" />
                <span>{item.location}</span>
              </span>
            </>
          )}
          {item.type && (
            <>
              <span className="text-[var(--border-color)]">|</span>
              <span className="text-[var(--text-muted)]">{item.type}</span>
            </>
          )}
        </div>

        {/* Summary */}
        {item.summary && (
          <p className="text-xs sm:text-sm font-mono text-[var(--text-secondary)] leading-relaxed mb-4">
            {item.summary}
          </p>
        )}

        {/* Responsibility Bullet Points (Highlights) */}
        {item.highlights && item.highlights.length > 0 && (
          <ul className="space-y-1.5 text-xs font-mono text-[var(--text-secondary)] mb-4">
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

        {/* Technology Stack Tags */}
        {item.technologies && item.technologies.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border-color)]">
            {item.technologies.map((technology) => (
              <span
                key={technology}
                className="text-[11px] font-mono px-2 py-1 bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-color)] hover:border-[var(--accent-green)] transition-colors"
              >
                {technology}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export interface ExperienceTimelineProps {
  items?: Experience[];
  className?: string;
}

export function ExperienceTimeline({
  items = experienceData,
  className = "relative max-w-4xl",
}: ExperienceTimelineProps) {
  const experiences = items && items.length > 0 ? items : experienceData;

  return (
    <div className={className}>
      {experiences.map((item, index) => (
        <TimelineItem
          key={item.id || `${item.company}-${item.role}-${index}`}
          item={item}
        />
      ))}
    </div>
  );
}

export default ExperienceTimeline;