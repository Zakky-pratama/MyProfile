"use client";

import { useCallback, useRef, useState } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ProjectCaseStudyModal } from "@/components/modals/ProjectCaseStudyModal";
import { useLanguage } from "@/context/LanguageContext";
import { AboutSection } from "@/sections/AboutSection";
import { HeroSection } from "@/sections/HeroSection";
import { JourneySection } from "@/sections/JourneySection";
import { ProjectsSection } from "@/sections/ProjectsSection";
import { SkillsSection } from "@/sections/SkillsSection";
import type { Project } from "@/types/portfolio";

export default function HomePage() {
  const { t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const modalTriggerRef = useRef<HTMLButtonElement | null>(null);

  const handleSelectProject = useCallback(
    (project: Project, triggerElement: HTMLButtonElement) => {
      modalTriggerRef.current = triggerElement;
      setSelectedProject(project);
    },
    []
  );

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const isModalOpen = selectedProject !== null;

  return (
    <>
      <div
        id="app-shell"
        aria-hidden={isModalOpen}
        className={`min-h-screen bg-mint-canvas text-forest-ink transition-all duration-200 ${
          isModalOpen
            ? "pointer-events-none select-none scale-[0.99] blur-[4px]"
            : ""
        }`}
      >
        <a href="#main-content" className="skip-link">
          {t.a11y.skipToContent}
        </a>

        <Navbar />

        <main id="main-content" tabIndex={-1}>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection onSelectProject={handleSelectProject} />
          <JourneySection />

          <section
            id="guestbook"
            aria-labelledby="guestbook-heading"
            className="border-t border-sage-surface/40"
          >
            <div className="mx-auto max-w-6xl px-lg py-3xl md:py-section">
              <h2
                id="guestbook-heading"
                className="font-display text-headline-lg-mobile text-forest-ink md:text-headline-lg"
              >
                {t.upcoming.guestbookHeading}
              </h2>
              <p className="mt-md max-w-prose rounded-2xl border border-sage-surface/40 bg-card-white p-lg text-pretty font-body text-body-md text-on-surface-muted">
                {t.upcoming.guestbookStatus}
              </p>
            </div>
          </section>

          <section
            id="contact"
            aria-labelledby="contact-heading"
            className="border-t border-sage-surface/40"
          >
            <div className="mx-auto max-w-6xl px-lg py-3xl md:py-section">
              <h2
                id="contact-heading"
                className="font-display text-headline-lg-mobile text-forest-ink md:text-headline-lg"
              >
                {t.upcoming.contactHeading}
              </h2>
              <p className="mt-md max-w-prose rounded-2xl border border-sage-surface/40 bg-card-white p-lg text-pretty font-body text-body-md text-on-surface-muted">
                {t.upcoming.contactStatus}
              </p>
            </div>
          </section>
        </main>

        <Footer />
      </div>

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={handleCloseModal}
        triggerRef={modalTriggerRef}
      />
    </>
  );
}
