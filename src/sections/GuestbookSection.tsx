"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import type { User } from "@supabase/supabase-js";
import { LogOut, RefreshCw, Send, Trash2 } from "lucide-react";
import { InlineToast } from "@/components/ui/InlineToast";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { GitHubIcon, GoogleIcon } from "@/components/ui/SocialIcons";
import { useLanguage } from "@/context/LanguageContext";
import {
  getSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";
import { guestbookMessageSchema } from "@/lib/validators";
import type { GuestbookEntry, OAuthProvider } from "@/types/guestbook";

type FetchStatus = "loading" | "ready" | "error" | "not_configured";

const MAX_MESSAGE_LENGTH = 500;

function readAuthErrorFromUrl(): boolean {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).has("auth_error");
}

function subscribeUrlChanges(callback: () => void): () => void {
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
}

function getProviderFromUser(user: User): OAuthProvider {
  const provider = user.app_metadata?.provider;
  return provider === "google" ? "google" : "github";
}

function getDisplayNameFromUser(user: User): string {
  const metadata = user.user_metadata ?? {};
  const candidate =
    metadata.full_name ||
    metadata.name ||
    metadata.user_name ||
    metadata.preferred_username ||
    user.email?.split("@")[0];

  if (typeof candidate === "string" && candidate.trim().length > 0) {
    return candidate.trim();
  }
  return "Visitor";
}

function getAvatarFromUser(user: User): string | null {
  const avatar = user.user_metadata?.avatar_url;
  return typeof avatar === "string" && avatar.startsWith("https://")
    ? avatar
    : null;
}

export function GuestbookSection() {
  const { locale, t } = useLanguage();
  const configured = isSupabaseConfigured();

  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [fetchStatus, setFetchStatus] = useState<FetchStatus>(
    configured ? "loading" : "not_configured"
  );
  const [user, setUser] = useState<User | null>(null);
  const [message, setMessage] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    variant: "success" | "error";
    message: string;
  } | null>(null);
  const [dismissedAuthError, setDismissedAuthError] = useState(false);

  const hasUrlAuthError = useSyncExternalStore(
    subscribeUrlChanges,
    readAuthErrorFromUrl,
    () => false
  );

  const adminEmail =
    process.env.NEXT_PUBLIC_ADMIN_EMAIL?.trim().toLowerCase() ?? "";

  const isAdmin = useMemo(() => {
    if (!user?.email || !adminEmail) return false;
    return user.email.toLowerCase() === adminEmail;
  }, [user, adminEmail]);

  const fetchEntries = useCallback(async () => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setFetchStatus("not_configured");
      return;
    }

    const { data, error } = await supabase
      .from("guestbook_entries")
      .select(
        "id, user_id, author_name, author_avatar, provider, message, created_at"
      )
      .order("created_at", { ascending: false })
      .limit(50);

    if (error) {
      setFetchStatus("error");
      return;
    }

    setEntries((data as GuestbookEntry[]) ?? []);
    setFetchStatus("ready");
  }, []);

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    let active = true;

    const initialize = async () => {
      const [{ data: userResult }, { data: listData, error: listError }] =
        await Promise.all([
          supabase.auth.getUser(),
          supabase
            .from("guestbook_entries")
            .select(
              "id, user_id, author_name, author_avatar, provider, message, created_at"
            )
            .order("created_at", { ascending: false })
            .limit(50),
        ]);

      if (!active) return;

      setUser(userResult.user ?? null);

      if (listError) {
        setFetchStatus("error");
      } else {
        setEntries((listData as GuestbookEntry[]) ?? []);
        setFetchStatus("ready");
      }
    };

    void initialize();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleRetry = async () => {
    setFetchStatus("loading");
    await fetchEntries();
  };

  const handleSignIn = async (provider: OAuthProvider) => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    setToast(null);
    const redirectTo = `${window.location.origin}/auth/callback?next=/#guestbook`;
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo },
    });

    if (error) {
      setToast({
        variant: "error",
        message: t.guestbook.errors.authFailed,
      });
    }
  };

  const handleSignOut = async () => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    await supabase.auth.signOut();
    setUser(null);
    setFieldError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setToast(null);

    const parsed = guestbookMessageSchema.safeParse({ message });
    if (!parsed.success) {
      const code = parsed.error.issues[0]?.message;
      setFieldError(
        code === "guestbook_too_long"
          ? t.guestbook.errors.tooLong
          : t.guestbook.errors.empty
      );
      return;
    }

    const supabase = getSupabaseBrowserClient();
    if (!supabase || !user) {
      setToast({
        variant: "error",
        message: t.guestbook.errors.submitFailed,
      });
      return;
    }

    setFieldError(null);
    setIsSubmitting(true);

    const payload = {
      user_id: user.id,
      author_name: getDisplayNameFromUser(user),
      author_avatar: getAvatarFromUser(user),
      provider: getProviderFromUser(user),
      message: parsed.data.message,
    };

    const { data, error } = await supabase
      .from("guestbook_entries")
      .insert(payload)
      .select(
        "id, user_id, author_name, author_avatar, provider, message, created_at"
      )
      .single();

    setIsSubmitting(false);

    if (error || !data) {
      setToast({
        variant: "error",
        message: t.guestbook.errors.submitFailed,
      });
      return;
    }

    setEntries((prev) => [data as GuestbookEntry, ...prev]);
    setMessage("");
    setToast({
      variant: "success",
      message: t.guestbook.submitSuccess,
    });
  };

  const handleDelete = async (entryId: string) => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase || !user) return;

    setToast(null);
    setDeletingId(entryId);

    const { error } = await supabase
      .from("guestbook_entries")
      .delete()
      .eq("id", entryId);

    setDeletingId(null);

    if (error) {
      setToast({
        variant: "error",
        message: t.guestbook.errors.deleteFailed,
      });
      return;
    }

    setEntries((prev) => prev.filter((item) => item.id !== entryId));
    setToast({
      variant: "success",
      message: t.guestbook.deleteSuccess,
    });
  };

  const formatTimestamp = (isoDate: string) => {
    try {
      return new Intl.DateTimeFormat(locale === "en" ? "en-US" : "id-ID", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date(isoDate));
    } catch {
      return isoDate;
    }
  };

  return (
    <section
      id="guestbook"
      aria-labelledby="guestbook-heading"
      className="border-t border-sage-surface/40"
    >
      <div className="mx-auto max-w-6xl px-lg py-3xl md:py-section">
        <MotionReveal className="max-w-2xl">
          <h2
            id="guestbook-heading"
            className="font-display text-headline-lg-mobile text-forest-ink md:text-headline-lg"
          >
            {t.guestbook.heading}
          </h2>
          <p className="mt-sm max-w-prose text-pretty font-body text-body-md text-on-surface-muted">
            {t.guestbook.subheading}
          </p>
        </MotionReveal>

        <MotionReveal delay={0.07} className="mt-xl grid grid-cols-1 items-start gap-xl lg:grid-cols-12">
          <div className="rounded-2xl border border-sage-surface/40 bg-card-white p-lg lg:col-span-5">
            {hasUrlAuthError && !dismissedAuthError ? (
              <div className="mb-md">
                <InlineToast
                  variant="error"
                  message={t.guestbook.authCallbackError}
                  onDismiss={() => setDismissedAuthError(true)}
                  dismissLabel={t.a11y.dismissNotification}
                />
              </div>
            ) : null}

            {toast ? (
              <div className="mb-md">
                <InlineToast
                  variant={toast.variant}
                  message={toast.message}
                  onDismiss={() => setToast(null)}
                  dismissLabel={t.a11y.dismissNotification}
                />
              </div>
            ) : null}

            {!user ? (
              <div>
                <p className="text-pretty font-body text-body-md text-on-surface-muted">
                  {t.guestbook.authPrompt}
                </p>

                <div className="mt-lg flex flex-col gap-sm">
                  <button
                    type="button"
                    disabled={!configured}
                    onClick={() => void handleSignIn("github")}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-sm rounded-xl border border-forest-ink bg-transparent px-lg py-3 font-body text-label-lg text-forest-ink transition-colors duration-200 hover:bg-forest-ink hover:text-mint-canvas disabled:opacity-50"
                  >
                    <GitHubIcon className="h-5 w-5" />
                    <span>{t.guestbook.signInGithub}</span>
                  </button>

                  <button
                    type="button"
                    disabled={!configured}
                    onClick={() => void handleSignIn("google")}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-sm rounded-xl border border-forest-ink bg-transparent px-lg py-3 font-body text-label-lg text-forest-ink transition-colors duration-200 hover:bg-forest-ink hover:text-mint-canvas disabled:opacity-50"
                  >
                    <GoogleIcon className="h-5 w-5" />
                    <span>{t.guestbook.signInGoogle}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-sm border-b border-sage-surface/30 pb-md">
                  <div className="flex items-center gap-sm">
                    {getAvatarFromUser(user) ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={getAvatarFromUser(user) ?? ""}
                        alt=""
                        width={40}
                        height={40}
                        referrerPolicy="no-referrer"
                        className="h-10 w-10 rounded-full border border-sage-surface/40 object-cover"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-mint-canvas font-display text-title-md text-forest-ink"
                      >
                        {getDisplayNameFromUser(user).charAt(0).toUpperCase()}
                      </div>
                    )}

                    <div>
                      <p className="font-body text-label-md text-outline">
                        {t.guestbook.signedInAs}
                      </p>
                      <div className="flex items-center gap-xs">
                        <p className="font-display text-title-md text-forest-ink">
                          {getDisplayNameFromUser(user)}
                        </p>
                        {isAdmin ? (
                          <span className="rounded-full bg-mint-canvas px-2 py-0.5 font-mono text-mono-sm text-primary">
                            {t.guestbook.adminBadge}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => void handleSignOut()}
                    className="inline-flex min-h-[44px] items-center gap-xs rounded-xl border border-sage-surface/40 bg-mint-canvas px-3 py-2 font-body text-label-lg text-forest-ink transition-colors duration-200 hover:border-teal-accent hover:text-primary"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    <span>{t.guestbook.signOut}</span>
                  </button>
                </div>

                <form
                  noValidate
                  onSubmit={(event) => void handleSubmit(event)}
                  className="mt-md space-y-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-sm">
                      <label
                        htmlFor="guestbook-message"
                        className="font-body text-label-lg text-forest-ink"
                      >
                        {t.guestbook.messageLabel}
                      </label>
                      <span
                        className={`font-mono text-mono-sm tabular-nums ${
                          message.trim().length > MAX_MESSAGE_LENGTH
                            ? "text-error"
                            : "text-outline"
                        }`}
                      >
                        {message.trim().length}/{MAX_MESSAGE_LENGTH}{" "}
                        {t.guestbook.characterLimitLabel}
                      </span>
                    </div>

                    <textarea
                      id="guestbook-message"
                      name="message"
                      rows={4}
                      maxLength={MAX_MESSAGE_LENGTH + 50}
                      value={message}
                      onChange={(event) => {
                        setMessage(event.target.value);
                        if (fieldError) setFieldError(null);
                      }}
                      placeholder={t.guestbook.messagePlaceholder}
                      aria-invalid={Boolean(fieldError)}
                      aria-describedby={
                        fieldError ? "guestbook-message-error" : undefined
                      }
                      className={`mt-xs w-full rounded-xl border bg-card-white px-md py-3 font-body text-body-md text-forest-ink placeholder:text-outline focus:outline-none focus:ring-2 ${
                        fieldError
                          ? "border-error focus:border-error focus:ring-error/25"
                          : "border-sage-surface focus:border-teal-accent focus:ring-teal-accent/25"
                      }`}
                    />

                    {fieldError ? (
                      <p
                        id="guestbook-message-error"
                        role="alert"
                        className="mt-xs font-body text-body-sm text-error"
                      >
                        {fieldError}
                      </p>
                    ) : null}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-sm rounded-xl bg-teal-accent px-lg py-3 font-body text-label-lg text-card-white transition-colors duration-200 hover:bg-primary disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {isSubmitting
                        ? t.guestbook.submittingButton
                        : t.guestbook.submitButton}
                    </span>
                  </button>
                </form>
              </div>
            )}
          </div>

          <div className="space-y-md lg:col-span-7">
            {fetchStatus === "loading" ? (
              <div
                role="status"
                aria-live="polite"
                className="space-y-md"
              >
                <p className="font-body text-body-sm text-on-surface-muted">
                  {t.guestbook.loadingState}
                </p>
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    aria-hidden="true"
                    className="animate-pulse rounded-2xl border border-sage-surface/40 bg-card-white p-md"
                  >
                    <div className="flex items-center justify-between">
                      <div className="h-4 w-32 rounded bg-surface-container-low" />
                      <div className="h-3 w-24 rounded bg-surface-container-low" />
                    </div>
                    <div className="mt-md h-4 w-full rounded bg-surface-container-low" />
                    <div className="mt-xs h-4 w-2/3 rounded bg-surface-container-low" />
                  </div>
                ))}
              </div>
            ) : null}

            {fetchStatus === "not_configured" ? (
              <div className="rounded-2xl border border-sage-surface/40 bg-card-white p-lg">
                <p className="text-pretty font-body text-body-md text-on-surface-muted">
                  {t.guestbook.notConfiguredState}
                </p>
              </div>
            ) : null}

            {fetchStatus === "error" ? (
              <div
                role="alert"
                className="rounded-2xl border border-error bg-card-white p-lg"
              >
                <p className="text-pretty font-body text-body-md text-error">
                  {t.guestbook.errorState}
                </p>
                <button
                  type="button"
                  onClick={() => void handleRetry()}
                  className="mt-md inline-flex min-h-[44px] items-center gap-xs rounded-xl border border-forest-ink px-lg py-2 font-body text-label-lg text-forest-ink transition-colors duration-200 hover:bg-forest-ink hover:text-mint-canvas"
                >
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  <span>{t.guestbook.retryButton}</span>
                </button>
              </div>
            ) : null}

            {fetchStatus === "ready" && entries.length === 0 ? (
              <div className="rounded-2xl border border-sage-surface/40 bg-card-white p-lg">
                <p className="text-pretty font-body text-body-md text-on-surface-muted">
                  {t.guestbook.emptyState}
                </p>
              </div>
            ) : null}

            {fetchStatus === "ready" && entries.length > 0 ? (
              <ul className="space-y-md">
                {entries.map((entry) => {
                  const canDelete = Boolean(
                    user && (user.id === entry.user_id || isAdmin)
                  );
                  const isDeleting = deletingId === entry.id;

                  return (
                    <li
                      key={entry.id}
                      className="rounded-2xl border border-sage-surface/40 bg-card-white p-md"
                    >
                      <div className="flex items-start justify-between gap-md">
                        <div className="flex items-center gap-sm">
                          {entry.author_avatar &&
                          entry.author_avatar.startsWith("https://") ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={entry.author_avatar}
                              alt=""
                              width={36}
                              height={36}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              className="h-9 w-9 shrink-0 rounded-full border border-sage-surface/40 object-cover"
                            />
                          ) : (
                            <div
                              aria-hidden="true"
                              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mint-canvas font-display text-body-sm font-semibold text-forest-ink"
                            >
                              {entry.author_name.charAt(0).toUpperCase()}
                            </div>
                          )}

                          <div>
                            <div className="flex flex-wrap items-center gap-xs">
                              <p className="font-display text-title-md text-forest-ink">
                                {entry.author_name}
                              </p>
                              <span className="rounded-full bg-mint-canvas px-2 py-0.5 font-mono text-mono-sm text-outline">
                                {entry.provider}
                              </span>
                            </div>
                            <time
                              dateTime={entry.created_at}
                              className="font-mono text-mono-sm tabular-nums text-outline"
                            >
                              {formatTimestamp(entry.created_at)}
                            </time>
                          </div>
                        </div>

                        {canDelete ? (
                          <button
                            type="button"
                            disabled={isDeleting}
                            onClick={() => void handleDelete(entry.id)}
                            aria-label={`${t.guestbook.deleteLabel} ${entry.author_name}`}
                            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sage-surface/40 text-error transition-colors duration-200 hover:border-error hover:bg-error/10 disabled:opacity-50"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        ) : null}
                      </div>

                      <p className="mt-sm whitespace-pre-line text-pretty font-body text-body-sm text-on-surface-muted">
                        {entry.message}
                      </p>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
