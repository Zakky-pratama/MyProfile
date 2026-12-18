import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    id: "studiorent",
    slug: "studiorent",
    // [TODO] Save a 16:9 .webp image in public/images/ and set e.g. "/images/project-studiorent.webp".
    thumbnail: "",
    techStack: ["Laravel", "React.js", "MySQL", "SQLite"],
    category: {
      en: "Full-Stack Web App",
      id: "Aplikasi Web Full-Stack",
    },
    title: {
      en: "StudioRent",
      id: "StudioRent",
    },
    shortDescription: {
      en: "Music equipment and studio rental management system built with Laravel, React.js, MySQL, and SQLite.",
      id: "Sistem manajemen sewa studio dan alat musik berbasis web menggunakan Laravel, React.js, MySQL, dan SQLite.",
    },
    problem: {
      en: "[TODO: Describe the real problem StudioRent solves (e.g., manual scheduling conflicts, equipment inventory tracking, or booking transparency).]",
      id: "[TODO: Jelaskan permasalahan nyata yang diselesaikan StudioRent (misalnya konflik jadwal manual, pelacakan stok alat, atau pencatatan booking).]",
    },
    solution: {
      en: "[TODO: Describe the technical solution you implemented in StudioRent using Laravel, React.js, and relational databases.]",
      id: "[TODO: Jelaskan solusi teknis yang dibangun di StudioRent menggunakan Laravel, React.js, dan database relasional.]",
    },
    highlights: {
      en: [
        "[TODO: Key feature or architecture highlight 1]",
        "[TODO: Key feature or architecture highlight 2]",
        "[TODO: Key feature or architecture highlight 3]",
      ],
      id: [
        "[TODO: Fitur utama atau poin arsitektur 1]",
        "[TODO: Fitur utama atau poin arsitektur 2]",
        "[TODO: Fitur utama atau poin arsitektur 3]",
      ],
    },
    githubUrl: "https://github.com/Zakky-pratama/StudioRent",
    // Optional: uncomment liveUrl only when an active domain/demo exists.
    // liveUrl: "https://your-live-domain.com",
  },
  {
    id: "app-perpustakaan",
    slug: "app-perpustakaan",
    // [TODO] Save a 16:9 .webp image in public/images/ and set e.g. "/images/project-perpustakaan.webp".
    thumbnail: "",
    techStack: ["Laravel", "MySQL"],
    category: {
      en: "Academic Web App",
      id: "Aplikasi Web Akademik",
    },
    title: {
      en: "app-perpustakaan",
      id: "app-perpustakaan",
    },
    shortDescription: {
      en: "Campus digital library management system built with Laravel 12 and MySQL.",
      id: "Sistem Perpustakaan Digital Kampus berbasis Laravel 12 dan MySQL.",
    },
    problem: {
      en: "[TODO: Describe the campus library workflow problem addressed by app-perpustakaan.]",
      id: "[TODO: Jelaskan permasalahan pengelolaan perpustakaan kampus yang diselesaikan oleh app-perpustakaan.]",
    },
    solution: {
      en: "[TODO: Describe how Laravel 12 and MySQL were structured to solve borrowing, catalog search, and member management.]",
      id: "[TODO: Jelaskan bagaimana Laravel 12 dan MySQL dirancang untuk mengelola peminjaman, katalog buku, dan data anggota.]",
    },
    highlights: {
      en: [
        "[TODO: Key feature or architecture highlight 1]",
        "[TODO: Key feature or architecture highlight 2]",
        "[TODO: Key feature or architecture highlight 3]",
      ],
      id: [
        "[TODO: Fitur utama atau poin arsitektur 1]",
        "[TODO: Fitur utama atau poin arsitektur 2]",
        "[TODO: Fitur utama atau poin arsitektur 3]",
      ],
    },
    githubUrl: "https://github.com/Zakky-pratama/app-perpustakaan",
    // Optional: uncomment liveUrl only when an active domain/demo exists.
    // liveUrl: "https://your-live-domain.com",
  },
];
