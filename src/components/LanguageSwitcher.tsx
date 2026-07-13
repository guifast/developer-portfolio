"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeStorageKey } from "@/components/LocaleDetector";
import {
  localeFromPathname,
  localePath,
  locales,
  type Locale,
} from "@/i18n/config";
import { translate } from "@/i18n/translations";
import { cn } from "@/lib/utils";

const languageNames: Record<Locale, string> = {
  en: "English",
  pt: "Portuguese",
  es: "Spanish",
};

export function LanguageSwitcher({ className }: { className?: string }) {
  const pathname = usePathname();
  const currentLocale = localeFromPathname(pathname);

  function rememberLocale(locale: Locale) {
    window.localStorage.setItem(localeStorageKey, locale);
  }

  return (
    <nav
      aria-label={translate(currentLocale, "Language")}
      className={cn(
        "inline-flex w-fit items-center rounded-full border border-border bg-surface p-1",
        className,
      )}
    >
      {locales.map((locale) => (
        <Link
          key={locale}
          href={localePath(pathname, locale)}
          hrefLang={locale}
          lang={locale}
          onClick={() => rememberLocale(locale)}
          aria-current={locale === currentLocale ? "page" : undefined}
          aria-label={translate(currentLocale, languageNames[locale])}
          className={cn(
            "focus-ring inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-2.5 font-mono text-[0.68rem] font-semibold transition",
            locale === currentLocale
              ? "bg-white text-ink"
              : "text-muted hover:bg-elevated hover:text-white",
          )}
        >
          {locale.toUpperCase()}
        </Link>
      ))}
    </nav>
  );
}
