"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function HomePage() {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div id="app-shell" className="min-h-screen bg-mint-canvas text-forest-ink">
      <a href="#main-content" className="skip-link">
        {t.a11y.skipToContent}
      </a>

      <header className="border-b border-sage-surface/40 bg-mint-canvas">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-lg py-md">
          <span className="font-display text-title-lg text-forest-ink">
            {t.meta.siteName}
          </span>

          <div
            role="group"
            aria-label={t.a11y.languageSwitcherLabel}
            className="inline-flex items-center rounded-full border border-sage-surface/40 bg-card-white p-1"
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              aria-label={t.a11y.switchToEnglish}
              className={`min-h-[44px] min-w-[44px] rounded-full px-md py-xs font-body text-label-lg transition-colors duration-200 ${
                locale === "en"
                  ? "bg-teal-accent text-card-white"
                  : "text-on-surface-muted hover:text-forest-ink"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("id")}
              aria-pressed={locale === "id"}
              aria-label={t.a11y.switchToIndonesian}
              className={`min-h-[44px] min-w-[44px] rounded-full px-md py-xs font-body text-label-lg transition-colors duration-200 ${
                locale === "id"
                  ? "bg-teal-accent text-card-white"
                  : "text-on-surface-muted hover:text-forest-ink"
              }`}
            >
              ID
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="mx-auto max-w-6xl px-lg py-3xl md:py-section">
        <section className="max-w-2xl rounded-2xl border border-sage-surface/40 bg-card-white p-lg md:p-2xl">
          <p className="mb-sm font-mono text-mono-sm text-teal-accent">
            {t.foundation.phaseLabel}
          </p>
          <h1 className="text-balance font-display text-display-lg-mobile text-forest-ink md:text-display-lg">
            {t.foundation.heading}
          </h1>
          <p className="mt-md max-w-prose text-pretty text-body-lg text-on-surface-muted">
            {t.foundation.summary}
          </p>
          <p className="mt-md font-mono text-mono-sm text-outline">
            {t.foundation.activeLocaleLabel}
          </p>
          <p className="mt-lg border-t border-sage-surface/30 pt-md text-body-sm text-on-surface-muted">
            {t.foundation.nextPhaseNote}
          </p>
          <p className="mt-sm text-body-sm text-outline">
            {t.foundation.ownerPlaceholderNote}
          </p>
        </section>
      </main>
    </div>
  );
}
