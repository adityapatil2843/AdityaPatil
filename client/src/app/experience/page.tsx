import { Metadata } from "next";
import { getExperience, getEducation } from "@/services/portfolioService";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TimelineItem } from "@/components/experience/TimelineItem";
import { EducationItem } from "@/components/experience/EducationItem";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Career milestones, engineering roles, and academic background of Aditya Patil.",
};

export default async function ExperiencePage() {
  const experiences = await getExperience();
  const educations = await getEducation();

  return (
    <div className="py-10 sm:py-16">
      <Container size="full">
        {/* Work Experience Section */}
        <section className="mb-16">
          <SectionHeading
            number="03"
            tag="CAREER TIMELINE"
            title="PROFESSIONAL EXPERIENCE"
            subtitle="Engineering roles, technical responsibilities, and system architectures delivered."
          />

          <div className="max-w-4xl">
            {experiences.map((exp) => (
              <TimelineItem key={exp.id} item={exp} />
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section className="pt-8 border-t border-[#14231b]">
          <SectionHeading
            number="04"
            tag="ACADEMIC BACKGROUND"
            title="EDUCATION & DEGREES"
            subtitle="Formal education, academic distinctions, and specialized technical coursework."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
            {educations.map((edu) => (
              <EducationItem key={edu.id} item={edu} />
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}
