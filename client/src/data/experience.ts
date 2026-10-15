import { Experience } from "@/types/experience";

export const experienceData: Experience[] = [
  {
    id: "exp-1",
    role: "AI & Full-Stack Engineer",
    company: "Software Systems & Engineering Lab",
    location: "India",
    type: "Full-time / Technical Lead",
    startDate: "2025",
    endDate: "PRESENT",
    current: true,
    summary:
      "Leading the design and development of production-grade AI-powered applications, distributed full-stack platforms, and microservices.",
    highlights: [
      "Architected high-throughput full-stack web platforms using Next.js, Node.js, and MongoDB handling thousands of concurrent interactions.",
      "Engineered automated semantic search and RAG pipelines integrating vector databases with LLMs for real-time document reasoning.",
      "Established strict TypeScript design patterns, automated CI/CD checks, and optimized database indexing to reduce API latency by 45%.",
      "Mentored junior engineers and conducted technical code reviews across frontend and backend codebases.",
    ],
    technologies: ["Next.js", "React", "Node.js", "Express", "MongoDB", "Python", "TypeScript", "Docker"],
  },
  {
    id: "exp-2",
    role: "Software Developer Intern / Project Associate",
    company: "Tech Innovations & Web Solutions",
    location: "India",
    type: "Internship",
    startDate: "2024",
    endDate: "2025",
    current: false,
    summary:
      "Developed responsive user interfaces, RESTful API endpoints, and database models for enterprise clients.",
    highlights: [
      "Built dynamic, responsive web interfaces with React and Tailwind CSS following pixel-perfect design standards.",
      "Created secure RESTful API routes with Express.js and implemented role-based authorization using JWT.",
      "Integrated third-party APIs and streamlined data validation pipelines using schema verification libraries.",
      "Collaborated in agile sprints with daily standups, issue tracking, and version-controlled Git branches.",
    ],
    technologies: ["React", "JavaScript", "Tailwind CSS", "Express.js", "MongoDB", "Git"],
  },
];

export const experience: Experience[] = experienceData;
export default experienceData;
