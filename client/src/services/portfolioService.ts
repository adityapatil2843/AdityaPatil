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

/**
 * Service abstraction for retrieving portfolio data.
 * In Phase 1: Fetches local typed mock datasets.
 * In Phase 2: Easily swappable to fetch from Express.js / MongoDB REST API.
 */
export async function getProfile(): Promise<Profile> {
  return profileData;
}

export async function getProjects(category?: ProjectCategory): Promise<Project[]> {
  if (!category || category === "ALL") {
    return projectsData;
  }
  return projectsData.filter((p) => p.category === category);
}

export async function getFeaturedProjects(): Promise<Project[]> {
  return projectsData.filter((p) => p.featured);
}

export async function getProjectById(id: string): Promise<Project | undefined> {
  return projectsData.find((p) => p.id === id);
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
