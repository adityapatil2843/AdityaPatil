import React from "react";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { Experience } from "@/types/experience";
import { Badge } from "@/components/ui/Badge";

interface TimelineItemProps {
  item: Experience;
}

export function TimelineItem({ item }: TimelineItemProps) {
  return (
    <div className="relative pl-6 sm:pl-8 pb-10 border-l border-[#1d3c2e] last:border-l-transparent last:pb-0 group">
      {/* Retro Timeline Node / Terminal Pin */}
      <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-none bg-[#090d0b] border-2 border-[#10b981] group-hover:border-[#00ff66] group-hover:shadow-[0_0_8px_rgba(0,255,102,0.4)] flex items-center justify-center transition-all">
        <div className="w-1.5 h-1.5 bg-[#00ff66]" />
      </div>

      <div className="terminal-box bg-[#0c1410] p-5 sm:p-6 border border-[#1d3c2e] hover:border-[#34d399] transition-all">
        {/* Header with Dates and Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 text-xs font-mono text-[#00ff66]">
            <Calendar className="w-3.5 h-3.5 text-[#34d399]" />
            <span className="font-semibold">
              {item.startDate} — {item.endDate}
            </span>
          </div>
          {item.current && (
            <Badge variant="active" size="sm">
              CURRENT
            </Badge>
          )}
        </div>

        {/* Role & Company */}
        <h3 className="text-lg sm:text-xl font-mono font-bold text-[#f3f4f6]">
          {item.role}
        </h3>
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#34d399] mt-1 mb-3">
          <span className="font-semibold text-[#a7f3d0] flex items-center gap-1.5">
            <Briefcase className="w-3.5 h-3.5" />
            {item.company}
          </span>
          <span className="text-[#1d3c2e]">|</span>
          <span className="text-[#6ee7b7]/80 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {item.location}
          </span>
          <span className="text-[#1d3c2e]">|</span>
          <span className="text-[#9ca3af]">{item.type}</span>
        </div>

        {/* Summary */}
        <p className="text-xs sm:text-sm text-[#9ca3af] font-mono leading-relaxed mb-4">
          {item.summary}
        </p>

        {/* Bullet Points */}
        <ul className="space-y-2 mb-4 text-xs font-mono text-[#6ee7b7]/90">
          {item.highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="text-[#00ff66] mt-0.5">{`>`}</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#14231b]">
          {item.technologies.map((t) => (
            <span
              key={t}
              className="text-[11px] font-mono px-2 py-0.5 bg-[#121c17] text-[#34d399] border border-[#1d3c2e]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
