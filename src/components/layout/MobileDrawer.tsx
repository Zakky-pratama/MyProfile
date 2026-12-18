"use client";

import { useEffect, useRef, type RefObject } from "react";
import { X } from "lucide-react";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profile";

export interface NavLinkItem {
  id: string;
  href: string;
  label: string;
}

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: NavLinkItem[];
  activeSection: string;
  triggerRef: RefObject<HTMLButtonElement | null>;
}

export function MobileDrawer({
  isOpen,
  onClose,
  navItems,
  activeSection,
  triggerRef,
}: MobileDrawerProps) {
  const { t } = useLanguage();
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const triggerElement = triggerRef.current;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !drawerRef.current) return;

      const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerElement?.focus();
    };
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end md:hidden">
      <div
        className="fixed inset-0 bg-forest-ink/30 backdrop-blur-sm transition-opacity duration-200"
        aria-hidden="true"
        onClick={onClose}
      />

      <div
        ref={drawerRef}
        id="mobile-navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-label={t.a11y.mainNavigation}
        className="relative z-10 flex h-full w-72 max-w-full flex-col justify-between border-l border-sage-surface/40 bg-mint-canvas p-lg shadow-xl transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)]"
      >
        <div>
          <div className="flex items-center justify-between border-b border-sage-surface/40 pb-md">
            <span className="font-display text-title-lg text-forest-ink">
              {profileConfig.brandName}
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={t.a11y.closeMenu}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sage-surface/40 bg-card-white text-forest-ink transition-colors duration-200 hover:border-teal-accent hover:text-primary"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label={t.a11y.mainNavigation} className="mt-lg">
            <ul className="flex flex-col gap-xs">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={onClose}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex min-h-[44px] items-center rounded-xl px-md font-body text-title-md transition-colors duration-200 ${
                        isActive
                          ? "border border-teal-accent/40 bg-card-white font-semibold text-primary"
                          : "text-on-surface-muted hover:bg-surface-container-low hover:text-forest-ink"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="border-t border-sage-surface/40 pt-md">
          <p className="mb-sm font-body text-label-md text-outline">
            {t.a11y.languageSwitcherLabel}
          </p>
          <LanguageSwitcher />
        </div>
      </div>
    </div>
  );
}
