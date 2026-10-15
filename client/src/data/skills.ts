import { SkillCategory } from "@/types/skill";

export const skillsData: SkillCategory[] = [
  {
    id: "languages",
    category: "LANGUAGES",
    description:
      "Programming languages used for application development, problem-solving, and database queries.",
    skills: [
      { name: "JavaScript", highlight: true },
      { name: "C++", highlight: true },
      { name: "Python"},
      { name: "Java" },
      { name: "SQL", level: "Familiar"},
    ],
  },
  {
    id: "frontend",
    category: "FRONTEND & MOBILE",
    description:
      "Building responsive web interfaces and cross-platform mobile applications.",
    skills: [
      { name: "React", highlight: true },
      { name: "Next.js", highlight: true },
      { name: "React Native", highlight: true },
      { name: "Tailwind CSS" },
      { name: "Bootstrap", level: "Familiar" },
      { name: "HTML & CSS" },
    ],
  },
  {
    id: "backend",
    category: "BACKEND DEVELOPMENT",
    description:
      "Developing backend applications, RESTful APIs, authentication workflows, and server-side integrations.",
    skills: [
      { name: "Node.js", highlight: true },
      { name: "Express.js", highlight: true },
      { name: "Django", level: "Familiar" },
      { name: "Spring Boot", level: "Familiar", highlight: true },
      { name: "REST APIs", highlight: true },
      { name: "JWT Authentication", level: "Familiar" },
      { name: "MVC Architecture", level: "Familiar" },
    ],
  },
  {
    id: "database",
    category: "DATABASES",
    description:
      "Working with relational and NoSQL databases for application data storage and management.",
    skills: [
      { name: "MongoDB", highlight: true },
      { name: "MySQL", highlight: true },
      { name: "PostgreSQL", level: "Familiar", highlight: true },
      { name: "Redis", level: "Familiar" },
    ],
  },
  {
    id: "ai-data",
    category: "AI / EMERGING TECH",
    description:
      "Exploring AI-powered applications, large language models, and intelligent API integrations.",
    skills: [
      { name: "Agentic AI", level: "Familiar", highlight: true },
      { name: "LLM Workflows", level: "Familiar", highlight: true },
      { name: "AI API Integrations", level: "Proficient", highlight: true },
    ],
  },
  {
    id: "tools",
    category: "DEVELOPER TOOLS",
    description:
      "Version control, API testing, development environments, and collaborative software delivery.",
    skills: [
      { name: "Git", level: "Proficient", highlight: true },
      { name: "GitHub", level: "Proficient", highlight: true },
      { name: "Postman", level: "Proficient", highlight: true },
      { name: "VS Code", level: "Proficient" },
      { name: "Agile / Scrum", level: "Familiar" },
    ],
  },
];