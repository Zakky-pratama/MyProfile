"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

interface LanguageSwitcherProps {
  className?: string;
  layoutIdPrefix?: string;
}

export function LanguageSwitcher({
  className = "",
  layoutIdPrefix = "lang",
}: LanguageSwitcherProps) {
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
        className={`relative min-h-[44px] min-w-[44px] rounded-full px-3 font-body text-label-lg transition-colors duration-200 ${
          locale === "en"
            ? "text-card-white"
            : "text-on-surface-muted hover:text-forest-ink"
        }`}
      >
        {locale === "en" ? (
          <motion.span
            layoutId={`${layoutIdPrefix}-active-pill`}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-teal-accent"
          />
        ) : null}
        <span className="relative z-10">EN</span>
      </button>

      <button
        type="button"
        onClick={() => setLocale("id")}
        aria-pressed={locale === "id"}
        aria-label={t.a11y.switchToIndonesian}
        className={`relative min-h-[44px] min-w-[44px] rounded-full px-3 font-body text-label-lg transition-colors duration-200 ${
          locale === "id"
            ? "text-card-white"
            : "text-on-surface-muted hover:text-forest-ink"
        }`}
      >
        {locale === "id" ? (
          <motion.span
            layoutId={`${layoutIdPrefix}-active-pill`}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-teal-accent"
          />
        ) : null}
        <span className="relative z-10">ID</span>
      </button>
    </div>
  );
}
