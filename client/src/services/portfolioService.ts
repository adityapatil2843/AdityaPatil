import { Profile } from "@/types/profile";
import { Project, ProjectCategory } from "@/types/project";
import { SkillCategory } from "@/types/skill";
import { Experience } from "@/types/experience";
import { Education } from "@/types/education";
import { SocialLink } from "@/types/social";

import { profileData } from "@/data/profile";
import { projectsData } from "@/data/projects";
import { skillsData } from "@/data/skills";
import { experienceData } from "@/data/experience";
import { educationData } from "@/data/education";
import { socialLinksData } from "@/data/socialLinks";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

/**
 * Service abstraction for retrieving portfolio data.
 * Fetches real GitHub projects dynamically via backend proxy API,
 * with safe fallback to curated portfolio data if offline.
 */
export async function getGitHubProjects(options?: {
  type?: "pinned" | "all";
  refresh?: boolean;
}): Promise<Project[]> {
  const type = options?.type || "pinned";
  const url = `${API_BASE_URL}/api/projects/github?type=${type}${options?.refresh ? "&refresh=true" : ""}`;

  try {
    const res = await fetch(url, {
      next: { revalidate: 120 }, // Cache on server for 2 minutes
    });

    if (!res.ok) {
      console.warn(`[portfolioService] API returned ${res.status}, using static fallback`);
      return projectsData;
    }

    const json = await res.json();
    if (json.success && Array.isArray(json.data) && json.data.length > 0) {
      return json.data;
    }
  } catch (err) {
    console.warn("[portfolioService] Failed to fetch projects from backend:", err);
  }

  return projectsData;
}

export async function getProfile(): Promise<Profile> {
  return profileData;
}

export async function getProjects(category?: ProjectCategory): Promise<Project[]> {
  const allProjects = await getGitHubProjects({ type: "all" });

  if (!category || category === "ALL") {
    return allProjects;
  }
  return allProjects.filter((p) => p.category === category);
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const pinnedProjects = await getGitHubProjects({ type: "pinned" });
  const featured = pinnedProjects.filter((p) => p.featured || p.isPinned);
  return featured.length > 0 ? featured : pinnedProjects.slice(0, 3);
}

export async function getProjectById(id: string): Promise<Project | undefined> {
  const allProjects = await getGitHubProjects({ type: "all" });
  return allProjects.find((p) => p.id === id);
}

export async function getSkills(): Promise<SkillCategory[]> {
  return skillsData;
}

export async function getExperience(): Promise<Experience[]> {
  return experienceData;
}

export async function getEducation(): Promise<Education[]> {
  return educationData;
}

export async function getSocialLinks(): Promise<SocialLink[]> {
  return socialLinksData;
}
