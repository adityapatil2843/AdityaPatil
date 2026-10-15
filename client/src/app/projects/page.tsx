import { Metadata } from "next";
import { getProjects } from "@/services/portfolioService";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ExternalLink } from "lucide-react";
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
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
          <SectionHeading
            number="02"
            tag="SOFTWARE ARCHIVE"
            title="PINNED PROJECTS"
            subtitle="Curated spotlight of pinned repositories synchronized directly with GitHub."
            className="mb-0 sm:mb-0"
          />

          <Button
            href="https://github.com/adityapatil2843"
            external={true}
            variant="outline"
            size="md"
            icon={<ExternalLink className="w-4 h-4" />}
            className="self-start sm:self-auto shrink-0"
          >
            VIEW GITHUB PROFILE
          </Button>
        </div>

        <ProjectsClient initialProjects={projects} />
      </Container>
    </div>
  );
}
