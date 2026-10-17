import React from "react";
import { SkillCategory } from "@/types/skill";
import { Code, Server, Database, Brain, Wrench, Layers } from "lucide-react";

interface SkillCategoryCardProps {
  category: SkillCategory;
}

export function SkillCategoryCard({ category }: SkillCategoryCardProps) {
  const getCategoryIcon = (id: string) => {
    switch (id) {
      case "languages":
        return <Code className="w-4 h-4 text-[var(--accent-green)]" />;
      case "frontend":
        return <Layers className="w-4 h-4 text-sky-600 dark:text-[#22d3ee]" />;
      case "backend":
        return <Server className="w-4 h-4 text-emerald-700 dark:text-[#34d399]" />;
      case "ai-data":
        return <Brain className="w-4 h-4 text-teal-700 dark:text-[#a7f3d0]" />;
      case "database":
        return <Database className="w-4 h-4 text-amber-600 dark:text-[#fbbf24]" />;
      case "tools":
      default:
        return <Wrench className="w-4 h-4 text-emerald-700 dark:text-[#10b981]" />;
    }
  };

  return (
    <div className="terminal-box terminal-box-hover p-5 sm:p-6 border rounded-2xl border-[var(--border-color)] flex flex-col h-full">
      {/* Category Header */}
      <div className="flex items-center gap-2 pb-3 mb-3 border-b border-[var(--border-color)]">
        {getCategoryIcon(category.id)}
        <h3 className="text-sm font-mono font-bold tracking-wider text-[var(--text-primary)] uppercase">
          {category.category}
        </h3>
      </div>

      <p className="text-xs text-[var(--text-muted)] font-mono mb-4 leading-relaxed">
        {category.description}
      </p>

      {/* Skill List */}
      <div className="mt-auto flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <div
            key={skill.name}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono border transition-all ${
              skill.highlight
                ? "bg-emerald-50 text-emerald-800 border-emerald-300 dark:bg-[#13221b] dark:text-[#00ff66] dark:border-[#00ff66]/40 shadow-xs font-semibold"
                : "bg-[var(--bg-secondary)] text-[var(--text-secondary)] border-[var(--border-color)] hover:border-[var(--accent-green)] hover:text-[var(--accent-green)]"
            }`}
          >
            <span className="text-[var(--accent-green)] font-bold">{`>`}</span>
            <span>{skill.name}</span>
            {skill.level && (
              <span className="text-[10px] opacity-70">[{skill.level}]</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
