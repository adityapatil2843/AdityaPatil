import { Metadata } from "next";
import { getProjects } from "@/services/portfolioService";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectsClient } from "./ProjectsClient";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore software development, artificial intelligence, and full-stack projects engineered by Aditya Patil.",
};

export const revalidate = 60;

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="py-10 sm:py-16">
      <Container size="full">
        <SectionHeading
          number="02"
          tag="SOFTWARE ARCHIVE"
          title="ENGINEERED PROJECTS"
          subtitle="A comprehensive catalog of intelligent applications, developer tools, and web platforms."
        />

        <ProjectsClient initialProjects={projects} />
      </Container>
    </div>
  );
}
