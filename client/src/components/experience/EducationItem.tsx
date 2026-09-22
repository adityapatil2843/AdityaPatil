import React from "react";
import { GraduationCap, MapPin, Award } from "lucide-react";
import { Education } from "@/types/education";
import { Badge } from "@/components/ui/Badge";

interface EducationItemProps {
  item: Education;
}

export function EducationItem({ item }: EducationItemProps) {
  return (
    <div className="terminal-box bg-[#0c1410] p-5 sm:p-6 border border-[#1d3c2e] hover:border-[#34d399] transition-all">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 text-xs font-mono text-[#00ff66]">
          <GraduationCap className="w-4 h-4 text-[#34d399]" />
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

      <h3 className="text-base sm:text-lg font-mono font-bold text-[#f3f4f6]">
        {item.degree}
      </h3>
      <div className="text-xs font-mono text-[#34d399] font-medium mt-0.5">
        {item.field}
      </div>

      <div className="flex items-center gap-2 text-xs font-mono text-[#9ca3af] mt-2 mb-4">
        <span>{item.institution}</span>
        <span className="text-[#1d3c2e]">|</span>
        <span className="flex items-center gap-1 text-[#6ee7b7]/80">
          <MapPin className="w-3.5 h-3.5" />
          {item.location}
        </span>
      </div>

      <ul className="space-y-1.5 text-xs font-mono text-[#6ee7b7]/90 pt-3 border-t border-[#14231b]">
        {item.highlights.map((h, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className="text-[#00ff66] mt-0.5">{`>`}</span>
            <span>{h}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
