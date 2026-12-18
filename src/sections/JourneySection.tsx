"use client";

import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { useLanguage } from "@/context/LanguageContext";
import { journeyItems } from "@/data/journey";

export function JourneySection() {
  const { locale, t } = useLanguage();

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="border-t border-sage-surface/40"
    >
      <div className="mx-auto max-w-6xl px-lg py-3xl md:py-section">
        <MotionReveal className="max-w-2xl">
          <h2
            id="journey-heading"
            className="font-display text-headline-lg-mobile text-forest-ink md:text-headline-lg"
          >
            {t.journey.heading}
          </h2>
          <p className="mt-sm max-w-prose text-pretty font-body text-body-md text-on-surface-muted">
            {t.journey.subheading}
          </p>
        </MotionReveal>

        <ol className="relative ml-2 mt-xl space-y-lg border-l-2 border-sage-surface/50 pl-lg md:pl-xl">
          {journeyItems.map((item, index) => (
            <li key={item.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-lg top-6 h-3 w-3 -translate-x-1/2 rounded-full bg-teal-accent ring-4 ring-mint-canvas md:-left-xl"
              />

              <MotionReveal delay={index * 0.07}>
              <article className="rounded-2xl border border-sage-surface/40 bg-card-white p-lg">
                <div className="flex flex-wrap items-center gap-sm">
                  <span className="rounded-full bg-mint-canvas px-3 py-1 font-mono text-mono-sm tabular-nums text-forest-ink">
                    {item.period}
                  </span>
                  <span className="rounded-full bg-surface-container-low px-3 py-1 font-body text-label-md text-primary">
                    {item.type[locale]}
                  </span>
                </div>

                <h3 className="mt-sm font-display text-title-lg text-forest-ink">
                  {item.title[locale]}
                </h3>
                <p className="mt-xs font-body text-body-sm font-semibold text-outline">
                  {item.organization[locale]}
                </p>

                <p className="mt-sm max-w-prose text-pretty font-body text-body-md text-on-surface-muted">
                  {item.description[locale]}
                </p>

                <ul className="mt-md flex flex-wrap gap-sm">
                  {item.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-sage-surface/40 bg-mint-canvas px-3 py-1 font-mono text-mono-sm text-forest-ink"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>

                {item.documentationImage ? (
                  <div className="mt-md overflow-hidden rounded-xl border border-sage-surface/30 bg-surface-container-low">
                    <Image
                      src={item.documentationImage}
                      alt={
                        item.documentationCaption?.[locale] ??
                        item.title[locale]
                      }
                      width={800}
                      height={450}
                      loading="lazy"
                      className="aspect-video w-full object-cover"
                    />
                  </div>
                ) : null}

                {item.githubUrl ? (
                  <div className="mt-md border-t border-sage-surface/30 pt-sm">
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-xs font-body text-label-lg text-primary transition-colors duration-200 hover:text-forest-ink"
                    >
                      <span>{t.journey.viewRepository}</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                ) : null}
              </article>
              </MotionReveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
