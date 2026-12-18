"use client";

import { Code2, Download, GraduationCap } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profile";

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-sage-surface/40"
    >
      <div className="mx-auto max-w-6xl px-lg py-3xl md:py-section">
        <MotionReveal>
          <h2
            id="about-heading"
            className="font-display text-headline-lg-mobile text-forest-ink md:text-headline-lg"
          >
            {t.about.heading}
          </h2>
        </MotionReveal>

        <div className="mt-xl grid grid-cols-1 items-start gap-2xl lg:grid-cols-12">
          <MotionReveal delay={0.07} className="lg:col-span-6">
            <p className="max-w-prose text-pretty font-body text-body-lg text-on-surface-muted">
              {t.about.bio}
            </p>

            {profileConfig.resumePath ? (
              <div className="mt-xl">
                <a
                  href={profileConfig.resumePath}
                  download
                  className="inline-flex min-h-[44px] items-center justify-center gap-sm rounded-xl border border-forest-ink bg-transparent px-lg py-3 font-body text-label-lg text-forest-ink transition-colors duration-200 hover:bg-forest-ink hover:text-mint-canvas"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{t.about.downloadCv}</span>
                </a>
              </div>
            ) : null}
          </MotionReveal>

          <div className="space-y-md lg:col-span-6">
            <MotionReveal delay={0.14}>
              <div className="rounded-2xl border border-sage-surface/40 bg-card-white p-lg">
                <div className="flex items-start gap-md">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mint-canvas text-primary">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-body text-label-md text-outline">
                      {t.about.educationLabel}
                    </p>
                    <h3 className="mt-xs font-display text-title-lg text-forest-ink">
                      {t.about.educationDegree}
                    </h3>
                    <p className="mt-xs font-body text-body-sm text-on-surface-muted">
                      {t.about.educationInstitution}
                    </p>
                  </div>
                </div>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.21}>
              <div className="rounded-2xl border border-sage-surface/40 bg-card-white p-lg">
                <div className="flex items-start gap-md">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mint-canvas text-primary">
                    <Code2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-body text-label-md text-outline">
                      {t.about.focusLabel}
                    </p>
                    <h3 className="mt-xs font-display text-title-lg text-forest-ink">
                      {t.about.focusTitle}
                    </h3>
                    <p className="mt-xs max-w-prose text-pretty font-body text-body-sm text-on-surface-muted">
                      {t.about.focusDescription}
                    </p>
                  </div>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
