import React from "react";
import { FaGithub, FaLinkedinIn, FaXTwitter, FaEnvelope, FaInstagram } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import { ExternalLink } from "lucide-react";
import { SocialLink } from "@/types/social";
import { cn } from "@/lib/utils";

interface SocialLinksListProps {
  links: SocialLink[];
  className?: string;
  itemClassName?: string;
  showLabels?: boolean;
}

export function SocialLinksList({
  links,
  className,
  itemClassName,
  showLabels = false,
}: SocialLinksListProps) {
  const getIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case "github":
        return <FaGithub className="w-3.5 h-3.5" />;
      case "linkedin":
        return <FaLinkedinIn className="w-3.5 h-3.5" />;
      case "mail":
      case "email":
        return <FaEnvelope className="w-3.5 h-3.5" />;
      case "twitter":
      case "x":
        return <FaXTwitter className="w-3.5 h-3.5" />;
      case "leetcode":
        return <SiLeetcode className="w-3.5 h-3.5" />;
      case "instagram":
      case "ig":
        return <FaInstagram className="w-3.5 h-3.5" />;
      default:
        return <ExternalLink className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {links.map((link) => (
        <a
          key={link.name}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit Aditya's ${link.name} profile`}
          className={cn(
            "inline-flex items-center gap-2 px-3 py-2 text-xs font-mono border border-[var(--border-color)] bg-[var(--bg-panel)] text-[var(--text-muted)] hover:text-[var(--accent-green)] hover:border-[var(--accent-green)] hover:bg-[var(--bg-secondary)] transition-all cursor-pointer select-none",
            itemClassName
          )}
        >
          {getIcon(link.icon)}
          {showLabels && <span className="uppercase font-medium">{link.name}</span>}
        </a>
      ))}
    </div>
  );
}
