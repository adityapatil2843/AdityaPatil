export interface SkillItem {
  name: string;
  level?: "Expert" | "Proficient" | "Familiar";
  highlight?: boolean;
}

export interface SkillCategory {
  id: string;
  category: string;
  description: string;
  skills: SkillItem[];
}
