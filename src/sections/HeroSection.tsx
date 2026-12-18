"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profile";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="mx-auto max-w-6xl px-lg py-3xl md:py-section"
    >
      <div className="grid grid-cols-1 items-center gap-2xl lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1
            id="hero-heading"
            className="text-balance font-display text-display-lg-mobile text-forest-ink md:text-display-lg"
          >
            {t.hero.name}
          </h1>

          <p className="mt-xs font-display text-headline-md text-primary">
            {t.hero.role}
          </p>

          <p className="mt-md inline-flex items-center gap-sm rounded-full border border-sage-surface/40 bg-card-white px-md py-1.5 font-body text-label-md text-forest-ink">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-teal-accent"
            />
            <span>{t.hero.availabilityStatus}</span>
          </p>

          <p className="mt-md max-w-prose text-pretty font-body text-body-lg text-on-surface-muted">
            {t.hero.summary}
          </p>

          <div className="mt-xl flex flex-wrap items-center gap-md">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center justify-center gap-sm rounded-xl bg-teal-accent px-lg py-3 font-body text-label-lg text-card-white transition-colors duration-200 hover:bg-primary"
            >
              {t.hero.ctaProjects}
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center justify-center gap-sm rounded-xl border border-forest-ink bg-transparent px-lg py-3 font-body text-label-lg text-forest-ink transition-colors duration-200 hover:bg-forest-ink hover:text-mint-canvas"
            >
              {t.hero.ctaContact}
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="mx-auto w-full max-w-sm rounded-2xl bg-gradient-to-br from-sage-surface to-teal-accent p-sm shadow-sm lg:max-w-none">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-surface-container-low">
              <Image
                src={profileConfig.portraitPath}
                alt={t.a11y.heroPortraitAlt}
                width={900}
                height={1200}
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
