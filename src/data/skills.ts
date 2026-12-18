import type { SkillCategory } from "@/types/portfolio";

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: {
      en: "Programming Languages",
      id: "Bahasa Pemrograman",
    },
    description: {
      en: "Core languages used across front-end logic, server scripting, and database queries.",
      id: "Bahasa inti yang digunakan untuk logika front-end, pemrograman server, dan kueri basis data.",
    },
    items: [
      { name: "C" },
      { name: "PHP" },
      { name: "Java" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "SQL" },
      { name: "HTML5" },
      { name: "CSS3" },
    ],
  },
  {
    id: "frameworks",
    title: {
      en: "Frameworks & Libraries",
      id: "Framework & Library",
    },
    description: {
      en: "UI and full-stack frameworks for structured components and maintainable web apps.",
      id: "Framework UI dan full-stack untuk komponen terstruktur dan aplikasi web yang mudah dirawat.",
    },
    items: [
      { name: "Laravel" },
      { name: "React.js" },
      { name: "Next.js" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    id: "tools",
    title: {
      en: "Tools & Ecosystem",
      id: "Tools & Ekosistem",
    },
    description: {
      en: "Relational databases, version control, and daily development environment.",
      id: "Basis data relasional, kontrol versi, dan lingkungan kerja pengembangan harian.",
    },
    items: [
      { name: "PostgreSQL" },
      { name: "MySQL" },
      { name: "SQLite" },
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" },
    ],
  },
];
