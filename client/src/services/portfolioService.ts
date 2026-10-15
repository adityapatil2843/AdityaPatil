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

async function fetchDirectPinnedFromGitHub(): Promise<Project[]> {
  try {
    const res = await fetch("https://github.com/adityapatil2843", {
      next: { revalidate: 300 },
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
      },
    });
    if (!res.ok) return [];

    const html = await res.text();
    // Parse pinned repositories from GitHub profile HTML
    const pinnedNames: string[] = [];
    const regex = /<span class="repo"[^>]*>([^<]+)<\/span>/g;
    let match;
    while ((match = regex.exec(html)) !== null) {
      const name = match[1].trim();
      if (name && !pinnedNames.includes(name)) {
        pinnedNames.push(name);
      }
    }

    if (pinnedNames.length === 0) return [];

    // Fetch repository metadata from GitHub REST API for each pinned repository
    const projects: Project[] = await Promise.all(
      pinnedNames.map(async (repoName, index) => {
        const curated = projectsData.find(
          (p) =>
            p.id.toLowerCase() === repoName.toLowerCase() ||
            p.githubUrl?.toLowerCase().endsWith(`/${repoName.toLowerCase()}`)
        );

        try {
          const repoRes = await fetch(`https://api.github.com/repos/adityapatil2843/${repoName}`, {
            next: { revalidate: 600 },
            headers: {
              "User-Agent": "aditya-portfolio",
              Accept: "application/vnd.github.v3+json",
            },
          });

          if (repoRes.ok) {
            const data = await repoRes.json();
            const lang = data.language || curated?.technologies[0] || "TypeScript";
            let category: Project["category"] = curated?.category || "WEB";
            const desc = (data.description || curated?.description || "").toLowerCase();
            if (desc.includes("ai") || desc.includes("machine learning") || desc.includes("copilot")) {
              category = "AI";
            } else if (desc.includes("system") || desc.includes("cli") || desc.includes("management")) {
              category = "SYSTEMS";
            }

            return {
              id: curated?.id || data.name.toLowerCase(),
              title: curated?.title || data.name.replace(/[-_]/g, " ").replace(/\b\w/g, (c: string) => c.toUpperCase()),
              tagline: curated?.tagline || data.description || "Pinned GitHub open-source repository",
              description:
                curated?.description ||
                data.description ||
                `Featured open-source project ${data.name} developed by Aditya Patil and pinned on GitHub.`,
              category,
              technologies: curated?.technologies || [lang, ...(data.topics || []).slice(0, 4)],
              features: curated?.features || [
                `Stars: ${data.stargazers_count} | Forks: ${data.forks_count}`,
                `Primary Language: ${lang}`,
                data.default_branch ? `Default Branch: ${data.default_branch}` : "Main repository",
              ],
              image: curated?.image,
              githubUrl: data.html_url || `https://github.com/adityapatil2843/${repoName}`,
              liveUrl: data.homepage || curated?.liveUrl || undefined,
              featured: true,
              isPinned: true,
              status: "ACTIVE",
              date: new Date(data.created_at || Date.now()).getFullYear().toString(),
              stars: data.stargazers_count,
              forks: data.forks_count,
            };
          }
        } catch {
          // fallback to curated or minimal representation if repo API rate-limited
        }

        if (curated) {
          return curated;
        }

        return {
          id: repoName.toLowerCase(),
          title: repoName.replace(/[-_]/g, " ").replace(/\b\w/g, (c: string) => c.toUpperCase()),
          tagline: `Pinned GitHub repository #${index + 1}`,
          description: `Pinned open-source repository ${repoName} directly from github.com/adityapatil2843.`,
          category: "WEB" as const,
          technologies: ["JavaScript", "TypeScript"],
          features: ["Pinned on GitHub profile", "Open Source Repository"],
          githubUrl: `https://github.com/adityapatil2843/${repoName}`,
          featured: true,
          isPinned: true,
          status: "ACTIVE" as const,
          date: "2026",
        };
      })
    );

    return projects;
  } catch (err) {
    console.warn("[portfolioService] Direct GitHub pinned fetch failed:", err);
    return [];
  }
}

/**
 * Service abstraction for retrieving portfolio data.
 * Always returns ONLY pinned GitHub projects.
 */
export async function getGitHubProjects(options?: {
  type?: "pinned" | "all";
  refresh?: boolean;
}): Promise<Project[]> {
  const url = `${API_BASE_URL}/api/projects/github?type=pinned${options?.refresh ? "&refresh=true" : ""}`;

  // 1. Try local Express backend API
  try {
    const res = await fetch(url, {
      cache: "no-store",
    });

    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        const pinnedList = json.data.filter((p: Project) => p.isPinned);
        if (pinnedList.length > 0) {
          return pinnedList;
        }
      }
    }
  } catch {
    // Backend offline, proceed to direct GitHub fetch
  }

  // 2. Fetch directly from GitHub pinned repositories
  const directPinned = await fetchDirectPinnedFromGitHub();
  if (directPinned.length > 0) {
    return directPinned;
  }

  // 3. Fallback to curated pinned GitHub projects
  return projectsData;
}

export async function getProfile(): Promise<Profile> {
  return profileData;
}

export async function getProjects(category?: ProjectCategory): Promise<Project[]> {
  const allProjects = await getGitHubProjects({ type: "pinned" });

  if (!category || category === "ALL") {
    return allProjects;
  }
  return allProjects.filter((p) => p.category === category);
}

export async function getFeaturedProjects(): Promise<Project[]> {
  return getGitHubProjects({ type: "pinned" });
}

export async function getProjectById(id: string): Promise<Project | undefined> {
  const allProjects = await getGitHubProjects({ type: "pinned" });
  return allProjects.find((p) => p.id.toLowerCase() === id.toLowerCase());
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
