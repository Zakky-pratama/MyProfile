"use client";

import { useLanguage } from "@/context/LanguageContext";

interface LanguageSwitcherProps {
  className?: string;
}

export function LanguageSwitcher({ className = "" }: LanguageSwitcherProps) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.a11y.languageSwitcherLabel}
      className={`inline-flex items-center rounded-full border border-sage-surface/40 bg-card-white p-1 ${className}`}
    >
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        aria-label={t.a11y.switchToEnglish}
        className={`min-h-[44px] min-w-[44px] rounded-full px-3 font-body text-label-lg transition-colors duration-200 ${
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
        className={`min-h-[44px] min-w-[44px] rounded-full px-3 font-body text-label-lg transition-colors duration-200 ${
          locale === "id"
            ? "bg-teal-accent text-card-white"
            : "text-on-surface-muted hover:text-forest-ink"
        }`}
      >
        ID
      </button>
    </div>
  );
}
