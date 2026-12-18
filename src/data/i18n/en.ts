import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    title: "Muhammad Zakky Pratama | Front-end Web Developer",
    description:
      "Personal portfolio of Muhammad Zakky Pratama, a Front-end Web Developer studying D3 Informatics Engineering at Politeknik Elektronika Negeri Surabaya.",
    siteName: "Muhammad Zakky Pratama",
  },
  a11y: {
    skipToContent: "Skip to main content",
    languageSwitcherLabel: "Language selection",
    switchToEnglish: "Switch language to English (US)",
    switchToIndonesian: "Switch language to Indonesian",
    mainNavigation: "Primary navigation",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    menuLabel: "Menu",
    heroPortraitAlt: "Portrait photo of Muhammad Zakky Pratama",
    socialLinksLabel: "Social and contact links",
    githubProfileLabel: "Visit GitHub profile",
    linkedinProfileLabel: "Visit LinkedIn profile",
    instagramProfileLabel: "Visit Instagram profile",
    emailContactLabel: "Send email to muhzapra7806@gmail.com",
    dismissNotification: "Dismiss notification",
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
    availabilityStatus: "Open to Collaboration and Remote Opportunities",
    name: "Muhammad Zakky Pratama",
    role: "Front-end Web Developer",
    summary:
      "Student in Informatics Engineering who enjoys building interfaces that are clean, intuitive, and reliable. My approach combines structured logic with modern design principles, resulting in digital experiences that are simple to use and satisfying to navigate.",
    ctaProjects: "View Projects",
    ctaContact: "Contact Me",
  },
  about: {
    heading: "About",
    bio: "Designing and building structured, maintainable web applications, from database schemas to clean interfaces. Open to remote collaboration.",
    downloadCv: "Download CV",
    educationLabel: "Education",
    educationDegree: "D3 Informatics Engineering",
    educationInstitution: "Politeknik Elektronika Negeri Surabaya (PENS)",
    focusLabel: "Primary Focus",
    focusTitle: "Web Development (Front-end)",
    focusDescription:
      "Engineering clean, accessible web experiences that prioritize fast load times, clear visual hierarchy, and intuitive user flows.",
  },
  skills: {
    heading: "Tech Stack",
    subheading:
      "Languages, frameworks, and tools used across academic and personal web projects.",
  },
  projects: {
    heading: "Projects",
    subheading:
      "Selected web applications with structured problem statements, technical solutions, and source repositories.",
    viewCaseStudy: "View Case Study",
    githubButton: "GitHub",
    githubRepoButton: "GitHub Repo",
    visitWebsiteButton: "Visit Website",
    closeModalLabel: "Close project case study modal",
    problemTitle: "The Problem",
    solutionTitle: "The Solution",
    highlightsTitle: "Key Highlights",
    techStackTitle: "Tech Stack",
    thumbnailPlaceholder: "[TODO: Add 16:9 .webp thumbnail in public/images/]",
    emptyState: "No projects published yet.",
    cardActionHint: "Open case study for",
  },
  journey: {
    heading: "Journey",
    subheading:
      "Chronological record of projects and campus organization roles.",
    viewRepository: "View Repository",
  },
  guestbook: {
    heading: "Guestbook",
    subheading:
      "Leave a short note or greeting. Publicly visible to visitors; sign in with GitHub or Google to post.",
    authPrompt:
      "Sign in with GitHub or Google to write a guestbook entry.",
    signInGithub: "Sign in with GitHub",
    signInGoogle: "Sign in with Google",
    signOut: "Sign out",
    signedInAs: "Signed in as",
    adminBadge: "Admin",
    messageLabel: "Message",
    messagePlaceholder: "Write your message here (up to 500 characters)...",
    characterLimitLabel: "characters",
    submitButton: "Post Message",
    submittingButton: "Posting...",
    loadingState: "Loading guestbook entries...",
    emptyState:
      "No guestbook entries yet. Sign in on the left to leave the first note.",
    errorState:
      "Could not load guestbook entries right now. Please try again.",
    notConfiguredState:
      "Guestbook database is not connected yet. Configure Supabase environment variables in .env.local to activate it.",
    retryButton: "Retry",
    deleteLabel: "Delete message from",
    deletingLabel: "Deleting...",
    submitSuccess: "Your guestbook message has been posted.",
    deleteSuccess: "Guestbook entry deleted.",
    authCallbackError:
      "Authentication could not be completed. Please try signing in again.",
    errors: {
      empty: "Please enter a message before posting.",
      tooLong: "Message must be 500 characters or fewer.",
      submitFailed: "Could not save your message. Please try again.",
      deleteFailed: "Could not delete this entry. Please try again.",
      authFailed: "Could not start sign-in. Please try again.",
    },
  },
  contact: {
    heading: "Contact",
    subheading:
      "Send a direct email inquiry for project collaboration, internships, or remote opportunities.",
    directChannelsTitle: "Direct Channels",
    nameLabel: "Name",
    namePlaceholder: "Your Name",
    emailLabel: "Email",
    emailPlaceholder: "email@example.com",
    subjectLabel: "Subject",
    subjects: {
      project_collaboration: "Project Collaboration",
      job_opportunity: "Job Opportunity",
      general_inquiry: "General Inquiry",
    },
    messageLabel: "Message",
    messagePlaceholder: "Write your message or project details here...",
    submitButton: "Send Message",
    submittingButton: "Sending...",
    successToast:
      "Your message has been sent directly to my inbox. Thank you for reaching out.",
    errorToast: "Failed to send your message. Please try again later.",
    rateLimitedToast:
      "Too many messages sent from this connection. Please wait a few minutes and try again.",
    notConfiguredToast:
      "Email service is not configured yet. Please add RESEND_API_KEY and CONTACT_RECEIVER_EMAIL to .env.local.",
    errors: {
      nameTooShort: "Name must be at least 2 characters.",
      nameTooLong: "Name must be 100 characters or fewer.",
      invalidEmail: "Please enter a valid email address (e.g. email@example.com).",
      emailTooLong: "Email must be 254 characters or fewer.",
      invalidSubject: "Please choose a valid subject.",
      messageTooShort: "Message must be at least 10 characters.",
      messageTooLong: "Message must be 2000 characters or fewer.",
    },
  },
  footer: {
    tagline: "Let's build something clear and useful together.",
    navigationTitle: "Navigation",
    connectTitle: "Connect",
    copyrightName: "Muhammad Zakky Pratama",
    copyrightNotice: "All rights reserved.",
  },
};
