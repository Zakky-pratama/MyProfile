import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    id: "studiorent",
    slug: "studiorent",
    thumbnail: "/images/project-studiorent.webp",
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
      en: "Manual tracking of studio and music gear rentals often causes stock discrepancies, billing mistakes, and slow monitoring of active rentals.",
      id: "Pencatatan sewa studio dan alat musik yang masih manual rawan memicu selisih stok, salah hitung biaya durasi, dan menyulitkan pemantauan alat yang sedang disewa.",
    },
    solution: {
      en: "Built StudioRent with a Laravel 12 REST API and React.js frontend to automate catalog browsing, transactions, and stock sync. Available in both MySQL and portable SQLite setups.",
      id: "Membangun StudioRent dengan REST API Laravel 12 dan antarmuka React.js untuk mengotomatisasi katalog, pencatatan transaksi, serta sinkronisasi stok. Tersedia versi MySQL dan SQLite yang portabel.",
    },
    highlights: {
      en: [
        "Public catalog with search, category filters, and an automated rental cost estimator.",
        "Role-based access separating Admin and Staff via Sanctum authentication.",
        "Multi-item rental orders with automatic stock updates and a KPI dashboard.",
      ],
      id: [
        "Katalog publik dengan pencarian, filter kategori, dan kalkulator estimasi biaya sewa.",
        "Hak akses terpisah untuk Admin dan Petugas menggunakan autentikasi Sanctum.",
        "Transaksi sewa multi-item dengan pembaruan stok otomatis dan ringkasan KPI dashboard.",
      ],
    },
    githubUrl: "https://github.com/Zakky-pratama/StudioRent",
    // Optional: uncomment liveUrl only when an active domain/demo exists.
    // liveUrl: "https://your-live-domain.com",
  },
  {
    id: "app-perpustakaan",
    slug: "app-perpustakaan",
    thumbnail: "/images/project-perpustakaan.webp",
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
      en: "Managing book catalogs, member records, and tracking loan and return statuses in a campus library was manual and prone to data inconsistencies.",
      id: "Pengelolaan katalog buku, data anggota, serta pelacakan status peminjaman dan pengembalian di perpustakaan kampus masih manual dan rawan tidak sinkron.",
    },
    solution: {
      en: "A Laravel 12 and MySQL web application that centralizes CRUD operations for books, categories, members, and loan transactions with role-based access control (Admin & Staff).",
      id: "Aplikasi web berbasis Laravel 12 dan MySQL yang memusatkan manajemen CRUD buku, kategori, anggota, dan transaksi peminjaman dengan hak akses berbasis role (Admin & Petugas).",
    },
    highlights: {
      en: [
        "Role-based authentication (Admin & Staff)",
        "Internal REST API consumption (/api/stats & /api/loans)",
        "Multi-book loan transactions & custom pagination",
      ],
      id: [
        "Autentikasi berbasis role (Admin & Petugas)",
        "Konsumsi REST API internal (/api/stats & /api/loans)",
        "Transaksi peminjaman multi-buku & pagination kustom",
      ],
    },
    githubUrl: "https://github.com/Zakky-pratama/app-perpustakaan",
    // Optional: uncomment liveUrl only when an active domain/demo exists.
    // liveUrl: "https://your-live-domain.com",
  },
];
