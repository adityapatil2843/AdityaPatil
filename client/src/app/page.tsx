import { getProfile, getFeaturedProjects, getSkills } from "@/services/portfolioService";
import { Hero } from "@/components/home/Hero";
import { AboutPreview } from "@/components/home/AboutPreview";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { SkillsPreview } from "@/components/home/SkillsPreview";
import { ContactCTA } from "@/components/home/ContactCTA";

export default async function HomePage() {
  const profile = await getProfile();
  const featuredProjects = await getFeaturedProjects();
  const skills = await getSkills();

  return (
    <div className="flex flex-col">
      {/* Hero Section with Interactive 90s Terminal */}
      <Hero profile={profile} />

      {/* Highlighted Engineering Projects */}
      <FeaturedProjects projects={featuredProjects} />

      {/* Core Technical Matrix */}
      <SkillsPreview skills={skills} />

      {/* About Section Overview */}
      <AboutPreview profile={profile} />

      

      {/* Contact Call to Action */}
      <ContactCTA profile={profile} />
    </div>
  );
}
