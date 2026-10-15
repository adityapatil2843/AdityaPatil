export type ProjectCategory = "ALL" | "AI" | "WEB" | "SYSTEMS" | "DATA";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: "AI" | "WEB" | "SYSTEMS" | "DATA";
  technologies: string[];
  features: string[];
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  status: "COMPLETED" | "ACTIVE" | "PROTOTYPE";
  date: string;
  stars?: number;
  forks?: number;
  isPinned?: boolean;
}

