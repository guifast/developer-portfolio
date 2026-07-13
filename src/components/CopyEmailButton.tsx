"use client";

import { useState } from "react";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";
import type { Locale } from "@/i18n/config";
import { translate } from "@/i18n/translations";

export function CopyEmailButton({
  className,
  locale = "en",
}: {
  className?: string;
  locale?: Locale;
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "missing">("idle");
  const hasEmail = !profile.email.startsWith("CONFIGURE_");

  async function copyEmail() {
    if (!hasEmail) {
      setStatus("missing");
      return;
    }

    await navigator.clipboard.writeText(profile.email);
    setStatus("copied");
    window.setTimeout(() => setStatus("idle"), 2000);
  }

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <button
        type="button"
        onClick={copyEmail}
        className="button-secondary w-fit"
      >
        {hasEmail
          ? translate(locale, "Copy email")
          : translate(locale, "Email to configure")}
      </button>
      <p aria-live="polite" className="min-h-5 text-sm text-muted">
        {status === "copied"
          ? translate(locale, "Email copied to clipboard.")
          : null}
        {status === "missing"
          ? translate(locale, "Set the email in src/content/profile.ts.")
          : null}
      </p>
    </div>
  );
}
