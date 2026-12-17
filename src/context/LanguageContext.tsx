"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { en } from "@/data/i18n/en";
import { id } from "@/data/i18n/id";
import type { Dictionary } from "@/data/i18n/types";
import type { Locale } from "@/types/portfolio";

const STORAGE_KEY = "myprofile-locale";
const LOCALE_EVENT = "myprofile-locale-change";

const dictionaries: Record<Locale, Dictionary> = {
  en,
  id,
};

let fallbackLocale: Locale = "en";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (nextLocale: Locale) => void;
  toggleLocale: () => void;
  t: Dictionary;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

function toHtmlLang(locale: Locale): string {
  return locale === "en" ? "en-US" : "id";
}

function getSnapshot(): Locale {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "id") {
      return saved;
    }
  } catch {
    // Fall back to in-memory locale if storage access is restricted.
  }
  return fallbackLocale;
}

function getServerSnapshot(): Locale {
  return "en";
}

function subscribe(callback: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === STORAGE_KEY) {
      callback();
    }
  };
  const onLocaleChange = () => callback();

  window.addEventListener("storage", onStorage);
  window.addEventListener(LOCALE_EVENT, onLocaleChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(LOCALE_EVENT, onLocaleChange);
  };
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = toHtmlLang(locale);
  }, [locale]);

  const setLocale = useCallback((nextLocale: Locale) => {
    fallbackLocale = nextLocale;
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage write failures when storage is blocked.
    }
    window.dispatchEvent(new Event(LOCALE_EVENT));
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === "en" ? "id" : "en");
  }, [locale, setLocale]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      t: dictionaries[locale],
    }),
    [locale, setLocale, toggleLocale]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
