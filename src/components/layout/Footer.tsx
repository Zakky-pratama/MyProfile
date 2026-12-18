"use client";

import { Mail } from "lucide-react";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
} from "@/components/ui/SocialIcons";
import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profile";

export function Footer() {
  const { t } = useLanguage();

  const quickLinks = [
    { href: "#hero", label: t.nav.home },
    { href: "#about", label: t.nav.about },
    { href: "#projects", label: t.nav.projects },
    { href: "#journey", label: t.nav.journey },
    { href: "#guestbook", label: t.nav.guestbook },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <footer className="bg-forest-ink text-mint-canvas">
      <div className="mx-auto max-w-6xl px-lg py-xl">
        <div className="grid grid-cols-1 gap-xl md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <a
              href="#hero"
              className="inline-flex min-h-[44px] items-center rounded-sm font-display text-title-lg text-mint-canvas transition-colors duration-200 hover:text-sage-surface"
            >
              {profileConfig.brandName}
            </a>
            <p className="mt-sm max-w-prose text-pretty text-body-md text-sage-surface">
              {t.footer.tagline}
            </p>
            <a
              href={`mailto:${profileConfig.socials.email}`}
              aria-label={t.a11y.emailContactLabel}
              className="mt-md inline-flex min-h-[44px] items-center gap-sm font-body text-body-sm text-mint-canvas transition-colors duration-200 hover:text-sage-surface"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{profileConfig.socials.email}</span>
            </a>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-display text-label-lg text-sage-surface">
              {t.footer.navigationTitle}
            </h2>
            <ul className="mt-sm grid grid-cols-2 gap-x-md gap-y-xs">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[44px] items-center font-body text-body-sm text-mint-canvas transition-colors duration-200 hover:text-sage-surface"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-label-lg text-sage-surface">
              {t.footer.connectTitle}
            </h2>
            <div
              role="group"
              aria-label={t.a11y.socialLinksLabel}
              className="mt-sm flex flex-wrap items-center gap-sm"
            >
              <a
                href={profileConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.a11y.githubProfileLabel}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sage-surface/20 text-mint-canvas transition-colors duration-200 hover:border-sage-surface hover:text-sage-surface"
              >
                <GitHubIcon />
              </a>
              <a
                href={profileConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.a11y.linkedinProfileLabel}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sage-surface/20 text-mint-canvas transition-colors duration-200 hover:border-sage-surface hover:text-sage-surface"
              >
                <LinkedInIcon />
              </a>
              <a
                href={profileConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.a11y.instagramProfileLabel}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sage-surface/20 text-mint-canvas transition-colors duration-200 hover:border-sage-surface hover:text-sage-surface"
              >
                <InstagramIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-xl border-t border-sage-surface/20 pt-lg">
          <p className="text-body-sm text-sage-surface">
            &copy; <span className="tabular-nums">{profileConfig.copyrightYear}</span>{" "}
            {t.footer.copyrightName}. {t.footer.copyrightNotice}
          </p>
        </div>
      </div>
    </footer>
  );
}
