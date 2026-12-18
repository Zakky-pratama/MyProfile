"use client";

import { AlertCircle, CheckCircle2, X } from "lucide-react";

interface InlineToastProps {
  variant: "success" | "error";
  message: string;
  onDismiss: () => void;
  dismissLabel: string;
}

export function InlineToast({
  variant,
  message,
  onDismiss,
  dismissLabel,
}: InlineToastProps) {
  const isError = variant === "error";

  return (
    <div
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
      className={`flex items-center justify-between gap-md rounded-xl border px-md py-3 ${
        isError
          ? "border-error bg-card-white text-error"
          : "border-teal-accent bg-mint-canvas text-forest-ink"
      }`}
    >
      <div className="flex items-start gap-sm">
        {isError ? (
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        ) : (
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-primary"
            aria-hidden="true"
          />
        )}
        <p className="font-body text-body-sm">{message}</p>
      </div>

      <button
        type="button"
        onClick={onDismiss}
        aria-label={dismissLabel}
        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
          isError
            ? "text-error hover:bg-error/10"
            : "text-forest-ink hover:bg-surface-container-low"
        }`}
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
