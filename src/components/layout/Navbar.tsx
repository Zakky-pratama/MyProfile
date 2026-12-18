"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Menu } from "lucide-react";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import {
  MobileDrawer,
  type NavLinkItem,
} from "@/components/layout/MobileDrawer";
import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profile";

const SECTION_IDS = [
  "hero",
  "about",
  "projects",
  "journey",
  "guestbook",
  "contact",
] as const;

export function Navbar() {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const navItems = useMemo<NavLinkItem[]>(
    () => [
      { id: "hero", href: "#hero", label: t.nav.home },
      { id: "about", href: "#about", label: t.nav.about },
      { id: "projects", href: "#projects", label: t.nav.projects },
      { id: "journey", href: "#journey", label: t.nav.journey },
      { id: "guestbook", href: "#guestbook", label: t.nav.guestbook },
      { id: "contact", href: "#contact", label: t.nav.contact },
    ],
    [t]
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        const topVisible = visible[0];
        if (topVisible?.target.id) {
          setActiveSection(topVisible.target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const closeDrawer = useCallback(() => {
    setIsDrawerOpen(false);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
          isScrolled
            ? "border-sage-surface/40 bg-mint-canvas/85 backdrop-blur-md"
            : "border-transparent bg-mint-canvas"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-md px-lg py-3">
          <a
            href="#hero"
            className="inline-flex min-h-[44px] items-center rounded-sm font-display text-title-lg text-forest-ink transition-colors duration-200 hover:text-primary"
          >
            {profileConfig.brandName}
          </a>

          <nav
            aria-label={t.a11y.mainNavigation}
            className="hidden items-center gap-xl md:flex"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`inline-flex min-h-[44px] items-center border-b-2 font-body text-label-lg transition-colors duration-200 ${
                    isActive
                      ? "border-teal-accent text-primary"
                      : "border-transparent text-on-surface-muted hover:text-primary"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-sm">
            <div className="hidden md:block">
              <LanguageSwitcher layoutIdPrefix="desktop" />
            </div>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              aria-expanded={isDrawerOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={t.a11y.openMenu}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-xs rounded-xl border border-sage-surface/40 bg-card-white px-3 font-body text-label-lg text-forest-ink transition-colors duration-200 hover:border-teal-accent hover:text-primary md:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
              <span>{t.a11y.menuLabel}</span>
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer
        isOpen={isDrawerOpen}
        onClose={closeDrawer}
        navItems={navItems}
        activeSection={activeSection}
        triggerRef={menuButtonRef}
      />
    </>
  );
}
