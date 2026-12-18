import type { JourneyItem } from "@/types/portfolio";

export const journeyItems: JourneyItem[] = [
  {
    id: "studiorent-2026",
    period: "2026",
    type: {
      en: "Project",
      id: "Proyek",
    },
    title: {
      en: "StudioRent (Full-Stack Web App)",
      id: "StudioRent (Full-Stack Web App)",
    },
    organization: {
      en: "Personal Project",
      id: "Proyek Personal",
    },
    description: {
      en: "Building a music equipment and studio rental management system using Laravel, React.js, MySQL, and SQLite.",
      id: "Membangun sistem manajemen sewa studio dan alat musik berbasis web menggunakan Laravel, React.js, MySQL, dan SQLite.",
    },
    skills: ["Laravel", "React.js", "MySQL", "SQLite"],
    githubUrl: "https://github.com/Zakky-pratama/StudioRent",
  },
  {
    id: "app-perpustakaan-2026",
    period: "2026",
    type: {
      en: "Project",
      id: "Proyek",
    },
    title: {
      en: "app-perpustakaan (Full-Stack Web App)",
      id: "app-perpustakaan (Full-Stack Web App)",
    },
    organization: {
      en: "Academic Project",
      id: "Proyek Akademik",
    },
    description: {
      en: "Built a campus digital library system using Laravel 12.",
      id: "Membangun Sistem Perpustakaan Digital Kampus berbasis Laravel 12.",
    },
    skills: ["Laravel", "MySQL"],
    githubUrl: "https://github.com/Zakky-pratama/app-perpustakaan",
  },
  {
    id: "lo-pkkmb-technogear-2026",
    period: "2026",
    type: {
      en: "Organization",
      id: "Organisasi",
    },
    title: {
      en: "Liaison Officer",
      id: "Liaison Officer",
    },
    organization: {
      en: "PKKMB & Technogear PENS",
      id: "PKKMB & Technogear PENS",
    },
    description: {
      en: "Guided incoming Informatics Engineering students through orientation programs and coordinated event logistics.",
      id: "Mendampingi mahasiswa baru Teknik Informatika selama masa orientasi serta membantu koordinasi kegiatan.",
    },
    skills: ["Communication", "Leadership", "Teamwork"],
  },
];
