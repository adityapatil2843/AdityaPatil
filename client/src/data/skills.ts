import { SkillCategory } from "@/types/skill";

export const skillsData: SkillCategory[] = [
  {
    id: "languages",
    category: "LANGUAGES",
    description: "Core programming languages utilized for software development and computational algorithms.",
    skills: [
      { name: "JavaScript", level: "Expert", highlight: true },
      { name: "TypeScript", level: "Expert", highlight: true },
      { name: "Python", level: "Expert", highlight: true },
      { name: "C++", level: "Proficient" },
      { name: "Java", level: "Proficient" },
      { name: "SQL", level: "Expert", highlight: true },
    ],
  },
  {
    id: "ai-data",
    category: "AI / DATA SCIENCE",
    description: "Machine learning frameworks, vector retrieval, and intelligent system architectures.",
    skills: [
      { name: "PyTorch", level: "Proficient", highlight: true },
      { name: "Machine Learning", level: "Expert", highlight: true },
      { name: "RAG Architectures", level: "Expert", highlight: true },
      { name: "LLM APIs & Tool Calling", level: "Expert", highlight: true },
      { name: "Data Science & Pandas", level: "Expert" },
      { name: "Computer Vision / OpenCV", level: "Proficient" },
      { name: "LangChain / LlamaIndex", level: "Proficient" },
      { name: "Vector Databases (Qdrant/Pinecone)", level: "Proficient" },
    ],
  },
  {
    id: "frontend",
    category: "FRONTEND",
    description: "Modern component-driven web interfaces, responsive UX, and performant state management.",
    skills: [
      { name: "React", level: "Expert", highlight: true },
      { name: "Next.js (App Router)", level: "Expert", highlight: true },
      { name: "Tailwind CSS", level: "Expert", highlight: true },
      { name: "React Native", level: "Proficient" },
      { name: "HTML5 / Semantic Web", level: "Expert" },
      { name: "CSS3 / Animations", level: "Expert" },
      { name: "State Management (Zustand/Context)", level: "Proficient" },
    ],
  },
  {
    id: "backend",
    category: "BACKEND",
    description: "Server architecture, microservices, RESTful interfaces, and secure API gateways.",
    skills: [
      { name: "Node.js", level: "Expert", highlight: true },
      { name: "Express.js", level: "Expert", highlight: true },
      { name: "REST APIs", level: "Expert", highlight: true },
      { name: "FastAPI", level: "Proficient", highlight: true },
      { name: "Authentication (JWT / OAuth / OTP)", level: "Proficient" },
      { name: "Microservices Architecture", level: "Proficient" },
    ],
  },
  {
    id: "database",
    category: "DATABASES",
    description: "Document stores, relational databases, caching, and data modeling.",
    skills: [
      { name: "MongoDB & Mongoose", level: "Expert", highlight: true },
      { name: "PostgreSQL", level: "Proficient", highlight: true },
      { name: "MySQL", level: "Proficient" },
      { name: "Redis Caching", level: "Proficient" },
    ],
  },
  {
    id: "tools",
    category: "DEVOPS & TOOLS",
    description: "Version control, container orchestration, CI/CD, and deployment infrastructure.",
    skills: [
      { name: "Git & GitHub", level: "Expert", highlight: true },
      { name: "Docker", level: "Proficient", highlight: true },
      { name: "Linux / Bash Scripting", level: "Expert", highlight: true },
      { name: "Vercel / Cloud Platforms", level: "Expert" },
      { name: "Postman / API Testing", level: "Expert" },
      { name: "AWS Cloud Fundamentals", level: "Familiar" },
    ],
  },
];
