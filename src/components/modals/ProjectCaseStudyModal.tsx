"use client";

import Image from "next/image";
import { useEffect, useRef, type RefObject } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ExternalLink, ImageIcon, X } from "lucide-react";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import { useLanguage } from "@/context/LanguageContext";
import type { Project } from "@/types/portfolio";

interface ProjectCaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
}

export function ProjectCaseStudyModal({
  project,
  onClose,
  triggerRef,
}: ProjectCaseStudyModalProps) {
  const { locale, t } = useLanguage();
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const rafId = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const triggerElement = triggerRef.current;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !modalRef.current) return;

      const focusable = modalRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerElement?.focus();
    };
  }, [project, onClose, triggerRef]);

  const hasLiveUrl = Boolean(project?.liveUrl?.trim());

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key={project.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-ink/35 p-md backdrop-blur-md"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          <motion.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-sage-surface/50 bg-card-white shadow-2xl"
          >
            <div className="flex items-start justify-between gap-md border-b border-sage-surface/40 bg-card-white px-lg py-md">
              <div>
                <span className="inline-block rounded-full border border-sage-surface/40 bg-mint-canvas px-3 py-1 font-mono text-mono-sm text-forest-ink">
                  {project.category[locale]}
                </span>
                <h2
                  id="project-modal-title"
                  className="mt-xs font-display text-headline-md text-forest-ink"
                >
                  {project.title[locale]}
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={t.projects.closeModalLabel}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sage-surface/40 bg-card-white text-forest-ink transition-colors duration-200 hover:border-teal-accent hover:text-primary"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-lg overflow-y-auto p-lg">
              <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-sage-surface/30 bg-surface-container-low">
                {project.thumbnail ? (
                  <Image
                    src={project.thumbnail}
                    alt={project.title[locale]}
                    width={1280}
                    height={720}
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-sm p-lg text-center">
                    <ImageIcon
                      className="h-8 w-8 text-outline"
                      aria-hidden="true"
                    />
                    <p className="max-w-sm font-mono text-mono-sm text-outline">
                      {t.projects.thumbnailPlaceholder}
                    </p>
                  </div>
                )}
              </div>

              <p className="max-w-prose text-pretty font-body text-body-md text-on-surface-muted">
                {project.shortDescription[locale]}
              </p>

              <div className="grid grid-cols-1 gap-md md:grid-cols-2">
                <section className="rounded-xl border border-sage-surface/40 bg-mint-canvas/70 p-md">
                  <h3 className="font-display text-title-md text-forest-ink">
                    {t.projects.problemTitle}
                  </h3>
                  <p className="mt-xs text-pretty font-body text-body-md text-on-surface-muted">
                    {project.problem[locale]}
                  </p>
                </section>

                <section className="rounded-xl border border-sage-surface/40 bg-mint-canvas/70 p-md">
                  <h3 className="font-display text-title-md text-forest-ink">
                    {t.projects.solutionTitle}
                  </h3>
                  <p className="mt-xs text-pretty font-body text-body-md text-on-surface-muted">
                    {project.solution[locale]}
                  </p>
                </section>
              </div>

              <div>
                <h3 className="font-display text-title-md text-forest-ink">
                  {t.projects.highlightsTitle}
                </h3>
                <ul className="mt-sm space-y-sm">
                  {project.highlights[locale].map((highlight, index) => (
                    <li
                      key={`${project.id}-highlight-${index}`}
                      className="flex items-start gap-sm font-body text-body-sm text-on-surface-muted"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-title-md text-forest-ink">
                  {t.projects.techStackTitle}
                </h3>
                <ul className="mt-sm flex flex-wrap gap-sm">
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-sage-surface/40 bg-mint-canvas px-3 py-1 font-mono text-mono-sm text-forest-ink"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-md border-t border-sage-surface/40 bg-card-white px-lg py-md">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-[44px] items-center justify-center gap-sm rounded-xl px-lg py-3 font-body text-label-lg transition-colors duration-200 ${
                  hasLiveUrl
                    ? "border border-forest-ink bg-transparent text-forest-ink hover:bg-forest-ink hover:text-mint-canvas"
                    : "bg-teal-accent text-card-white hover:bg-primary"
                }`}
              >
                <GitHubIcon className="h-4 w-4" />
                <span>{t.projects.githubRepoButton}</span>
              </a>

              {hasLiveUrl && project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-sm rounded-xl bg-teal-accent px-lg py-3 font-body text-label-lg text-card-white transition-colors duration-200 hover:bg-primary"
                >
                  <span>{t.projects.visitWebsiteButton}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
