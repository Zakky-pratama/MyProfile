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
  };
  nav: {
    home: string;
    about: string;
    projects: string;
    journey: string;
    guestbook: string;
    contact: string;
  };
  foundation: {
    phaseLabel: string;
    heading: string;
    summary: string;
    activeLocaleLabel: string;
    nextPhaseNote: string;
    ownerPlaceholderNote: string;
  };
}
