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
    dismissNotification: string;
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
  guestbook: {
    heading: string;
    subheading: string;
    authPrompt: string;
    signInGithub: string;
    signInGoogle: string;
    signOut: string;
    signedInAs: string;
    adminBadge: string;
    messageLabel: string;
    messagePlaceholder: string;
    characterLimitLabel: string;
    submitButton: string;
    submittingButton: string;
    loadingState: string;
    emptyState: string;
    errorState: string;
    notConfiguredState: string;
    retryButton: string;
    deleteLabel: string;
    deletingLabel: string;
    submitSuccess: string;
    deleteSuccess: string;
    authCallbackError: string;
    errors: {
      empty: string;
      tooLong: string;
      submitFailed: string;
      deleteFailed: string;
      authFailed: string;
    };
  };
  contact: {
    heading: string;
    subheading: string;
    directChannelsTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjects: {
      project_collaboration: string;
      job_opportunity: string;
      general_inquiry: string;
    };
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    submittingButton: string;
    successToast: string;
    errorToast: string;
    rateLimitedToast: string;
    notConfiguredToast: string;
    errors: {
      nameTooShort: string;
      nameTooLong: string;
      invalidEmail: string;
      emailTooLong: string;
      invalidSubject: string;
      messageTooShort: string;
      messageTooLong: string;
    };
  };
  footer: {
    tagline: string;
    navigationTitle: string;
    connectTitle: string;
    copyrightName: string;
    copyrightNotice: string;
  };
}
