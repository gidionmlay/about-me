export type SkillCategory = {
  name: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    skills: ["React", "Next.js", "JavaScript", "TypeScript", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    name: "Backend",
    skills: ["Node.js", "Express.js", "PHP", "Django"],
  },
  {
    name: "Databases",
    skills: ["PostgreSQL", "MySQL/MariaDB", "MongoDB", "Prisma"],
  },
  {
    name: "Design",
    skills: ["Figma", "UI/UX Design", "Prototyping", "Design Systems"],
  },
  {
    name: "Tools & Infrastructure",
    skills: ["Git", "GitHub", "Linux", "Networking", "Cloud", "Deployment"],
  },
];
