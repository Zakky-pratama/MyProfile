export interface Dictionary {
  meta: {
    title: string;
    description: string;
    siteName: string;
  };
  a11y: {
    skipToContent: string;
    languageSwitcherLabel: string;
    switchToEnglish: string;
    switchToIndonesian: string;
    mainNavigation: string;
    openMenu: string;
    closeMenu: string;
    menuLabel: string;
    heroPortraitAlt: string;
    socialLinksLabel: string;
    githubProfileLabel: string;
    linkedinProfileLabel: string;
    instagramProfileLabel: string;
    emailContactLabel: string;
  };
  nav: {
    home: string;
    about: string;
    projects: string;
    journey: string;
    guestbook: string;
    contact: string;
  };
  hero: {
    availabilityStatus: string;
    name: string;
    role: string;
    summary: string;
    ctaProjects: string;
    ctaContact: string;
  };
  about: {
    heading: string;
    bio: string;
    downloadCv: string;
    educationLabel: string;
    educationDegree: string;
    educationInstitution: string;
    focusLabel: string;
    focusTitle: string;
    focusDescription: string;
  };
  skills: {
    heading: string;
    subheading: string;
  };
  projects: {
    heading: string;
    subheading: string;
    viewCaseStudy: string;
    githubButton: string;
    githubRepoButton: string;
    visitWebsiteButton: string;
    closeModalLabel: string;
    problemTitle: string;
    solutionTitle: string;
    highlightsTitle: string;
    techStackTitle: string;
    thumbnailPlaceholder: string;
    emptyState: string;
    cardActionHint: string;
  };
  journey: {
    heading: string;
    subheading: string;
    viewRepository: string;
  };
  upcoming: {
    guestbookHeading: string;
    guestbookStatus: string;
    contactHeading: string;
    contactStatus: string;
  };
  footer: {
    tagline: string;
    navigationTitle: string;
    connectTitle: string;
    copyrightName: string;
    copyrightNotice: string;
  };
}
