"use client";

import { Layers, Terminal, Wrench } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { useLanguage } from "@/context/LanguageContext";
import { skillCategories } from "@/data/skills";
import type { SkillCategory } from "@/types/portfolio";

const categoryIcons: Record<SkillCategory["id"], typeof Terminal> = {
  languages: Terminal,
  frameworks: Layers,
  tools: Wrench,
};

export function SkillsSection() {
  const { locale, t } = useLanguage();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-sage-surface/40"
    >
      <div className="mx-auto max-w-6xl px-lg py-3xl md:py-section">
        <MotionReveal className="max-w-2xl">
          <h2
            id="skills-heading"
            className="font-display text-headline-lg-mobile text-forest-ink md:text-headline-lg"
          >
            {t.skills.heading}
          </h2>
          <p className="mt-sm max-w-prose text-pretty font-body text-body-md text-on-surface-muted">
            {t.skills.subheading}
          </p>
        </MotionReveal>

        <div className="mt-xl grid grid-cols-1 items-stretch gap-lg md:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = categoryIcons[category.id];
            return (
              <MotionReveal
                key={category.id}
                delay={index * 0.07}
                className="flex"
              >
                <div className="flex w-full flex-col justify-between rounded-2xl border border-sage-surface/40 bg-card-white p-lg">
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint-canvas text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-md font-display text-title-lg text-forest-ink">
                      {category.title[locale]}
                    </h3>
                    <p className="mt-xs text-pretty font-body text-body-sm text-on-surface-muted">
                      {category.description[locale]}
                    </p>
                  </div>

                  <ul className="mt-lg flex flex-wrap gap-sm">
                    {category.items.map((item) => (
                      <li
                        key={item.name}
                        className="rounded-full border border-sage-surface/40 bg-mint-canvas px-3 py-1 font-mono text-mono-sm text-forest-ink"
                      >
                        {item.name}
                      </li>
                    ))}
                  </ul>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
