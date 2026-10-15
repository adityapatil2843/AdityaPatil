import React from "react";
import { FaGithub } from "react-icons/fa6";
import { ExternalLink, Cpu, Globe, Terminal, Database, Star, GitFork } from "lucide-react";
import { Project } from "@/types/project";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "AI":
        return <Cpu className="w-3.5 h-3.5 text-[#00ff66]" />;
      case "WEB":
        return <Globe className="w-3.5 h-3.5 text-[#22d3ee]" />;
      case "DATA":
        return <Database className="w-3.5 h-3.5 text-[#fbbf24]" />;
      default:
        return <Terminal className="w-3.5 h-3.5 text-[#a7f3d0]" />;
    }
  };

  return (
    <div className="terminal-box terminal-box-hover flex flex-col h-full bg-[#0c1410] border border-[#1d3c2e] p-5 sm:p-6 transition-all duration-200 group">
      {/* Top Meta Bar */}
      <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#14231b] text-xs font-mono">
        <div className="flex items-center gap-2">
          {getCategoryIcon(project.category)}
          <Badge
            variant={
              project.category === "AI"
                ? "active"
                : project.category === "WEB"
                ? "cyan"
                : project.category === "DATA"
                ? "amber"
                : "default"
            }
            size="sm"
          >
            {project.category}
          </Badge>
        </div>

        <div className="flex items-center gap-2.5 text-[11px] text-[#34d399]/70">
          {project.stars !== undefined && project.stars > 0 && (
            <span className="flex items-center gap-1 text-[#fbbf24]">
              <Star className="w-3 h-3 fill-current" />
              <span>{project.stars}</span>
            </span>
          )}
          {project.forks !== undefined && project.forks > 0 && (
            <span className="flex items-center gap-1 text-[#9ca3af]">
              <GitFork className="w-3 h-3" />
              <span>{project.forks}</span>
            </span>
          )}
          <span>[{project.date}]</span>
          {project.isPinned ? (
            <span className="text-[#00ff66] font-bold">📌 PINNED</span>
          ) : project.featured ? (
            <span className="text-[#00ff66] font-bold">★ FEATURED</span>
          ) : null}
        </div>
      </div>

      {/* Project Title & Tagline */}
      <div className="mb-3">
        <h3 className="text-lg sm:text-xl font-mono font-bold text-[#f3f4f6] group-hover:text-[#00ff66] transition-colors">
          {project.title}
        </h3>
        <p className="text-xs text-[#00ff66]/90 font-mono mt-0.5">
          {project.tagline}
        </p>
      </div>

      {/* Description */}
      <p className="text-xs sm:text-sm text-[#9ca3af] font-mono leading-relaxed mb-4 line-clamp-3">
        {project.description}
      </p>

      {/* Key Highlights / Features */}
      {project.features && project.features.length > 0 && (
        <ul className="mb-5 space-y-1.5 text-xs font-mono text-[#6ee7b7]/80">
          {project.features.slice(0, 2).map((feat, idx) => (
            <li key={idx} className="flex items-start gap-1.5">
              <span className="text-[#00ff66] mt-0.5">{`>`}</span>
              <span className="line-clamp-1">{feat}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Tech Stack Badges */}
      <div className="mt-auto pt-4 border-t border-[#14231b]">
        <div className="flex flex-wrap gap-1.5 mb-4">
          {(project.technologies || []).map((tech) => (
            <span
              key={tech}
              className="text-[11px] font-mono px-2 py-0.5 bg-[#121c17] text-[#34d399] border border-[#1d3c2e]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Links */}
        <div className="flex items-center gap-2 pt-1">
          {project.liveUrl && (
            <Button
              href={project.liveUrl}
              external={true}
              variant="primary"
              size="sm"
              icon={<ExternalLink className="w-3.5 h-3.5" />}
              className="flex-1"
            >
              LIVE DEMO
            </Button>
          )}

          {project.githubUrl && (
            <Button
              href={project.githubUrl}
              external={true}
              variant="secondary"
              size="sm"
              icon={<FaGithub className="w-3.5 h-3.5" />}
              className={project.liveUrl ? "shrink-0" : "flex-1"}
            >
              CODE
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
