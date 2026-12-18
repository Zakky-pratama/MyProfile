import type { Dictionary } from "./types";

export const id: Dictionary = {
  meta: {
    title: "Muhammad Zakky Pratama | Front-end Web Developer",
    description:
      "Portofolio personal Muhammad Zakky Pratama, Front-end Web Developer dan mahasiswa D3 Teknik Informatika Politeknik Elektronika Negeri Surabaya.",
    siteName: "Muhammad Zakky Pratama",
  },
  a11y: {
    skipToContent: "Langsung ke konten utama",
    languageSwitcherLabel: "Pilihan bahasa",
    switchToEnglish: "Ubah bahasa ke English (US)",
    switchToIndonesian: "Ubah bahasa ke Bahasa Indonesia",
    mainNavigation: "Navigasi utama",
    openMenu: "Buka menu navigasi",
    closeMenu: "Tutup menu navigasi",
    menuLabel: "Menu",
    heroPortraitAlt: "Foto portrait Muhammad Zakky Pratama",
    socialLinksLabel: "Tautan media sosial dan kontak",
    githubProfileLabel: "Kunjungi profil GitHub",
    linkedinProfileLabel: "Kunjungi profil LinkedIn",
    instagramProfileLabel: "Kunjungi profil Instagram",
    emailContactLabel: "Kirim email ke muhzapra7806@gmail.com",
    dismissNotification: "Tutup notifikasi",
  },
  nav: {
    home: "Home",
    about: "About",
    projects: "Projects",
    journey: "Journey",
    guestbook: "Guestbook",
    contact: "Contact",
  },
  hero: {
    availabilityStatus: "Terbuka untuk Kolaborasi dan Peluang Remote",
    name: "Muhammad Zakky Pratama",
    role: "Front-end Web Developer",
    summary:
      "Mahasiswa Teknik Informatika yang senang membangun antarmuka yang bersih, intuitif, dan andal. Pendekatan saya memadukan logika terstruktur dengan prinsip desain modern, menghasilkan pengalaman digital yang sederhana untuk digunakan dan memuaskan untuk dinavigasi.",
    ctaProjects: "Lihat Proyek",
    ctaContact: "Hubungi Saya",
  },
  about: {
    heading: "About",
    bio: "Merancang dan membangun aplikasi web yang terstruktur dan mudah dirawat, mulai dari skema database hingga antarmuka yang bersih. Terbuka untuk kolaborasi remote.",
    downloadCv: "Unduh CV",
    educationLabel: "Pendidikan",
    educationDegree: "D3 Teknik Informatika",
    educationInstitution: "Politeknik Elektronika Negeri Surabaya",
    focusLabel: "Fokus Bidang",
    focusTitle: "Web Development (Front-end)",
    focusDescription:
      "Merancang pengalaman web yang bersih dan aksesibel dengan prioritas kecepatan muat, hierarki visual yang jelas, serta alur pengguna yang intuitif.",
  },
  skills: {
    heading: "Tech Stack",
    subheading:
      "Bahasa pemrograman, framework, dan perangkat yang digunakan dalam proyek akademik maupun personal.",
  },
  projects: {
    heading: "Projects",
    subheading:
      "Daftar aplikasi web pilihan beserta studi kasus permasalahan, solusi teknis, dan repositori kode.",
    viewCaseStudy: "Lihat Studi Kasus",
    githubButton: "GitHub",
    githubRepoButton: "Repo GitHub",
    visitWebsiteButton: "Kunjungi Situs",
    closeModalLabel: "Tutup popup studi kasus proyek",
    problemTitle: "Permasalahan",
    solutionTitle: "Solusi yang Dibangun",
    highlightsTitle: "Fitur & Poin Utama",
    techStackTitle: "Tech Stack",
    thumbnailPlaceholder:
      "[TODO: Tambahkan thumbnail 16:9 .webp di public/images/]",
    emptyState: "Belum ada proyek yang dipublikasikan.",
    cardActionHint: "Buka studi kasus untuk",
  },
  journey: {
    heading: "Journey",
    subheading:
      "Catatan kronologis proyek dan peran organisasi yang dijalani.",
    viewRepository: "Lihat Repositori",
  },
  guestbook: {
    heading: "Guestbook",
    subheading:
      "Tinggalkan pesan atau sapaan singkat. Daftar pesan tampil untuk publik; masuk via GitHub atau Google untuk menulis pesan.",
    authPrompt:
      "Masuk menggunakan akun GitHub atau Google untuk menulis pesan di guestbook.",
    signInGithub: "Masuk dengan GitHub",
    signInGoogle: "Masuk dengan Google",
    signOut: "Keluar",
    signedInAs: "Masuk sebagai",
    adminBadge: "Admin",
    messageLabel: "Pesan",
    messagePlaceholder: "Tulis pesanmu di sini (maksimal 500 karakter)...",
    characterLimitLabel: "karakter",
    submitButton: "Kirim Pesan",
    submittingButton: "Mengirim...",
    loadingState: "Memuat pesan guestbook...",
    emptyState:
      "Belum ada pesan guestbook. Masuk di panel sebelah kiri untuk meninggalkan pesan pertama.",
    errorState:
      "Gagal memuat pesan guestbook saat ini. Silakan coba lagi.",
    notConfiguredState:
      "Database Guestbook belum terhubung. Lengkapi environment variables Supabase di .env.local untuk mengaktifkannya.",
    retryButton: "Coba Lagi",
    deleteLabel: "Hapus pesan dari",
    deletingLabel: "Menghapus...",
    submitSuccess: "Pesan guestbook kamu berhasil dikirim.",
    deleteSuccess: "Pesan guestbook berhasil dihapus.",
    authCallbackError:
      "Proses login belum selesai. Silakan coba masuk kembali.",
    errors: {
      empty: "Harap tulis pesan terlebih dahulu sebelum mengirim.",
      tooLong: "Pesan maksimal 500 karakter.",
      submitFailed: "Gagal menyimpan pesan. Silakan coba lagi.",
      deleteFailed: "Gagal menghapus pesan ini. Silakan coba lagi.",
      authFailed: "Gagal memulai login OAuth. Silakan coba lagi.",
    },
  },
  contact: {
    heading: "Contact",
    subheading:
      "Kirim pesan langsung ke email saya untuk kolaborasi proyek, peluang kerja, atau diskusi lainnya.",
    directChannelsTitle: "Kontak Langsung",
    nameLabel: "Nama",
    namePlaceholder: "Nama Anda",
    emailLabel: "Email",
    emailPlaceholder: "email@example.com",
    subjectLabel: "Subjek",
    subjects: {
      project_collaboration: "Project Collaboration",
      job_opportunity: "Job Opportunity",
      general_inquiry: "General Inquiry",
    },
    messageLabel: "Pesan",
    messagePlaceholder: "Tulis pesan atau detail kebutuhan kamu di sini...",
    submitButton: "Kirim Pesan",
    submittingButton: "Mengirim...",
    successToast:
      "Pesanmu sudah terkirim langsung ke inbox email saya. Terima kasih telah menghubungi.",
    errorToast: "Gagal mengirim pesan. Silakan coba beberapa saat lagi.",
    rateLimitedToast:
      "Terlalu banyak pengiriman pesan dari koneksi ini. Silakan tunggu beberapa menit lalu coba lagi.",
    notConfiguredToast:
      "Layanan email belum dikonfigurasi. Isi RESEND_API_KEY dan CONTACT_RECEIVER_EMAIL di .env.local.",
    errors: {
      nameTooShort: "Nama minimal terdiri dari 2 karakter.",
      nameTooLong: "Nama maksimal 100 karakter.",
      invalidEmail: "Masukkan alamat email yang valid (contoh: email@example.com).",
      emailTooLong: "Email maksimal 254 karakter.",
      invalidSubject: "Pilih subjek yang tersedia.",
      messageTooShort: "Pesan minimal terdiri dari 10 karakter.",
      messageTooLong: "Pesan maksimal 2000 karakter.",
    },
  },
  footer: {
    tagline: "Mari bangun sesuatu yang jelas dan bermanfaat bersama.",
    navigationTitle: "Navigasi",
    connectTitle: "Terhubung",
    copyrightName: "Muhammad Zakky Pratama",
    copyrightNotice: "Hak cipta dilindungi.",
  },
};
