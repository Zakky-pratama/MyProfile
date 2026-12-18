"use client";

import { useRef, useState, type FormEvent } from "react";
import { Mail, Send } from "lucide-react";
import { InlineToast } from "@/components/ui/InlineToast";
import { MotionReveal } from "@/components/ui/MotionReveal";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
} from "@/components/ui/SocialIcons";
import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profile";
import {
  contactSchema,
  contactSubjects,
  type ContactSubject,
} from "@/lib/validators";

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection() {
  const { t } = useLanguage();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState<ContactSubject>(
    "project_collaboration"
  );
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<{
    variant: "success" | "error";
    message: string;
  } | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const mapErrorCode = (code: string): string => {
    switch (code) {
      case "name_too_short":
        return t.contact.errors.nameTooShort;
      case "name_too_long":
        return t.contact.errors.nameTooLong;
      case "invalid_email":
        return t.contact.errors.invalidEmail;
      case "email_too_long":
        return t.contact.errors.emailTooLong;
      case "invalid_subject":
        return t.contact.errors.invalidSubject;
      case "message_too_short":
        return t.contact.errors.messageTooShort;
      case "message_too_long":
        return t.contact.errors.messageTooLong;
      default:
        return t.contact.errorToast;
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setToast(null);

    const parsed = contactSchema.safeParse({
      name,
      email,
      subject,
      message,
      website,
    });

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (field === "name" && !nextErrors.name) {
          nextErrors.name = mapErrorCode(issue.message);
        } else if (field === "email" && !nextErrors.email) {
          nextErrors.email = mapErrorCode(issue.message);
        } else if (field === "subject" && !nextErrors.subject) {
          nextErrors.subject = mapErrorCode(issue.message);
        } else if (field === "message" && !nextErrors.message) {
          nextErrors.message = mapErrorCode(issue.message);
        }
      }

      setErrors(nextErrors);

      if (nextErrors.name) {
        nameRef.current?.focus();
      } else if (nextErrors.email) {
        emailRef.current?.focus();
      } else if (nextErrors.message) {
        messageRef.current?.focus();
      }
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(parsed.data),
      });

      if (response.status === 429) {
        setToast({
          variant: "error",
          message: t.contact.rateLimitedToast,
        });
        return;
      }

      if (response.status === 503) {
        setToast({
          variant: "error",
          message: t.contact.notConfiguredToast,
        });
        return;
      }

      if (!response.ok) {
        setToast({
          variant: "error",
          message: t.contact.errorToast,
        });
        return;
      }

      setName("");
      setEmail("");
      setSubject("project_collaboration");
      setMessage("");
      setWebsite("");
      setToast({
        variant: "success",
        message: t.contact.successToast,
      });
    } catch {
      setToast({
        variant: "error",
        message: t.contact.errorToast,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-sage-surface/40"
    >
      <div className="mx-auto max-w-6xl px-lg py-3xl md:py-section">
        <MotionReveal>
        <div className="rounded-2xl border border-sage-surface/40 bg-card-white p-lg md:p-2xl">
          <div className="grid grid-cols-1 gap-2xl lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2
                id="contact-heading"
                className="font-display text-headline-lg-mobile text-forest-ink md:text-headline-lg"
              >
                {t.contact.heading}
              </h2>
              <p className="mt-sm max-w-prose text-pretty font-body text-body-md text-on-surface-muted">
                {t.contact.subheading}
              </p>

              <div className="mt-xl border-t border-sage-surface/30 pt-lg">
                <h3 className="font-display text-title-md text-forest-ink">
                  {t.contact.directChannelsTitle}
                </h3>

                <ul className="mt-md space-y-sm">
                  <li>
                    <a
                      href={`mailto:${profileConfig.socials.email}`}
                      aria-label={t.a11y.emailContactLabel}
                      className="inline-flex min-h-[44px] items-center gap-sm font-body text-body-sm text-primary transition-colors duration-200 hover:text-forest-ink"
                    >
                      <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span>{profileConfig.socials.email}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={profileConfig.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t.a11y.githubProfileLabel}
                      className="inline-flex min-h-[44px] items-center gap-sm font-body text-body-sm text-primary transition-colors duration-200 hover:text-forest-ink"
                    >
                      <GitHubIcon className="h-5 w-5 shrink-0" />
                      <span>GitHub</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={profileConfig.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t.a11y.linkedinProfileLabel}
                      className="inline-flex min-h-[44px] items-center gap-sm font-body text-body-sm text-primary transition-colors duration-200 hover:text-forest-ink"
                    >
                      <LinkedInIcon className="h-5 w-5 shrink-0" />
                      <span>LinkedIn</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={profileConfig.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t.a11y.instagramProfileLabel}
                      className="inline-flex min-h-[44px] items-center gap-sm font-body text-body-sm text-primary transition-colors duration-200 hover:text-forest-ink"
                    >
                      <InstagramIcon className="h-5 w-5 shrink-0" />
                      <span>Instagram</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                noValidate
                onSubmit={(event) => void handleSubmit(event)}
                className="space-y-md"
              >
                {toast ? (
                  <InlineToast
                    variant={toast.variant}
                    message={toast.message}
                    onDismiss={() => setToast(null)}
                    dismissLabel={t.a11y.dismissNotification}
                  />
                ) : null}

                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(event) => setWebsite(event.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-md sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-body text-label-lg text-forest-ink"
                    >
                      {t.contact.nameLabel}
                    </label>
                    <input
                      ref={nameRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(event) => {
                        setName(event.target.value);
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      placeholder={t.contact.namePlaceholder}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? "contact-name-error" : undefined
                      }
                      className={`mt-xs w-full rounded-xl border bg-card-white px-md py-3 font-body text-body-md text-forest-ink placeholder:text-outline focus:outline-none focus:ring-2 ${
                        errors.name
                          ? "border-error focus:border-error focus:ring-error/25"
                          : "border-sage-surface focus:border-teal-accent focus:ring-teal-accent/25"
                      }`}
                    />
                    {errors.name ? (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-xs font-body text-body-sm text-error"
                      >
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-body text-label-lg text-forest-ink"
                    >
                      {t.contact.emailLabel}
                    </label>
                    <input
                      ref={emailRef}
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      placeholder={t.contact.emailPlaceholder}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "contact-email-error" : undefined
                      }
                      className={`mt-xs w-full rounded-xl border bg-card-white px-md py-3 font-body text-body-md text-forest-ink placeholder:text-outline focus:outline-none focus:ring-2 ${
                        errors.email
                          ? "border-error focus:border-error focus:ring-error/25"
                          : "border-sage-surface focus:border-teal-accent focus:ring-teal-accent/25"
                      }`}
                    />
                    {errors.email ? (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-xs font-body text-body-sm text-error"
                      >
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <fieldset>
                  <legend className="font-body text-label-lg text-forest-ink">
                    {t.contact.subjectLabel}
                  </legend>
                  <div className="mt-xs flex flex-wrap gap-sm">
                    {contactSubjects.map((item) => {
                      const isSelected = subject === item;
                      return (
                        <label
                          key={item}
                          className={`inline-flex min-h-[44px] items-center rounded-full border px-md py-2 font-body text-label-lg transition-colors duration-200 focus-within:ring-2 focus-within:ring-teal-accent focus-within:ring-offset-2 ${
                            isSelected
                              ? "border-teal-accent bg-teal-accent text-card-white"
                              : "border-sage-surface/40 bg-mint-canvas text-forest-ink hover:border-teal-accent"
                          }`}
                        >
                          <input
                            type="radio"
                            name="subject"
                            value={item}
                            checked={isSelected}
                            onChange={() => setSubject(item)}
                            className="sr-only"
                          />
                          <span>{t.contact.subjects[item]}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-body text-label-lg text-forest-ink"
                  >
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    ref={messageRef}
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={message}
                    onChange={(event) => {
                      setMessage(event.target.value);
                      if (errors.message) {
                        setErrors((prev) => ({
                          ...prev,
                          message: undefined,
                        }));
                      }
                    }}
                    placeholder={t.contact.messagePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    className={`mt-xs w-full rounded-xl border bg-card-white px-md py-3 font-body text-body-md text-forest-ink placeholder:text-outline focus:outline-none focus:ring-2 ${
                      errors.message
                        ? "border-error focus:border-error focus:ring-error/25"
                        : "border-sage-surface focus:border-teal-accent focus:ring-teal-accent/25"
                    }`}
                  />
                  {errors.message ? (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-xs font-body text-body-sm text-error"
                    >
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[44px] items-center justify-center gap-sm rounded-xl bg-teal-accent px-lg py-3 font-body text-label-lg text-card-white transition-colors duration-200 hover:bg-primary disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {isSubmitting
                      ? t.contact.submittingButton
                      : t.contact.submitButton}
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
        </MotionReveal>
      </div>
    </section>
  );
}
