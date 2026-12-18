"use client";

import Image from "next/image";
import { ArrowUpRight, ExternalLink, ImageIcon } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import { useLanguage } from "@/context/LanguageContext";
import { projects } from "@/data/projects";
import type { Project } from "@/types/portfolio";

interface ProjectsSectionProps {
  onSelectProject: (
    project: Project,
    triggerElement: HTMLButtonElement
  ) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const { locale, t } = useLanguage();

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-sage-surface/40"
    >
      <div className="mx-auto max-w-6xl px-lg py-3xl md:py-section">
        <MotionReveal className="max-w-2xl">
          <h2
            id="projects-heading"
            className="font-display text-headline-lg-mobile text-forest-ink md:text-headline-lg"
          >
            {t.projects.heading}
          </h2>
          <p className="mt-sm max-w-prose text-pretty font-body text-body-md text-on-surface-muted">
            {t.projects.subheading}
          </p>
        </MotionReveal>

        {projects.length === 0 ? (
          <p className="mt-xl rounded-2xl border border-sage-surface/40 bg-card-white p-lg font-body text-body-md text-on-surface-muted">
            {t.projects.emptyState}
          </p>
        ) : (
          <div className="mt-xl grid grid-cols-1 items-stretch gap-lg md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => {
              const hasLiveUrl = Boolean(project.liveUrl?.trim());
              return (
                <MotionReveal
                  key={project.id}
                  delay={index * 0.07}
                  className="flex"
                >
                <article
                  className="group relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-sage-surface/40 bg-card-white transition-all duration-200 hover:-translate-y-1 hover:border-teal-accent hover:shadow-lg has-[button:focus-visible]:ring-2 has-[button:focus-visible]:ring-teal-accent has-[button:focus-visible]:ring-offset-2"
                >
                  <div>
                    <div className="relative aspect-video w-full overflow-hidden bg-surface-container-low">
                      {project.thumbnail ? (
                        <>
                          <Image
                            src={project.thumbnail}
                            alt={project.title[locale]}
                            width={1280}
                            height={720}
                            loading="lazy"
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-teal-accent/35 via-sage-surface/10 to-transparent"
                          />
                        </>
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-xs p-md text-center">
                          <ImageIcon
                            className="h-7 w-7 text-outline"
                            aria-hidden="true"
                          />
                          <span className="font-mono text-mono-sm text-outline">
                            {t.projects.thumbnailPlaceholder}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-lg">
                      <span className="inline-block rounded-full border border-sage-surface/40 bg-mint-canvas px-3 py-1 font-mono text-mono-sm text-forest-ink">
                        {project.category[locale]}
                      </span>

                      <h3 className="mt-sm font-display text-title-lg text-forest-ink">
                        <button
                          type="button"
                          onClick={(event) =>
                            onSelectProject(project, event.currentTarget)
                          }
                          aria-label={`${t.projects.cardActionHint} ${project.title[locale]}`}
                          className="text-left focus-visible:outline-none after:absolute after:inset-0 after:z-0"
                        >
                          {project.title[locale]}
                        </button>
                      </h3>

                      <p className="mt-xs text-pretty font-body text-body-sm text-on-surface-muted">
                        {project.shortDescription[locale]}
                      </p>

                      <ul className="mt-md flex flex-wrap gap-xs">
                        {project.techStack.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-full border border-sage-surface/40 bg-mint-canvas px-2.5 py-0.5 font-mono text-mono-sm text-forest-ink"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>

                      <p className="mt-md inline-flex items-center gap-xs font-body text-label-lg text-primary">
                        <span>{t.projects.viewCaseStudy}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 flex flex-wrap items-center gap-sm border-t border-sage-surface/30 px-lg py-md">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-xs rounded-xl border border-forest-ink bg-transparent px-md py-2 font-body text-label-lg text-forest-ink transition-colors duration-200 hover:bg-forest-ink hover:text-mint-canvas"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>{t.projects.githubButton}</span>
                    </a>

                    {hasLiveUrl && project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-xs rounded-xl bg-teal-accent px-md py-2 font-body text-label-lg text-card-white transition-colors duration-200 hover:bg-primary"
                      >
                        <span>{t.projects.visitWebsiteButton}</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </article>
                </MotionReveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
