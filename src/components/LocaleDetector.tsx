"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  defaultLocale,
  isLocale,
  localeFromPathname,
  localePath,
} from "@/i18n/config";

export const localeStorageKey = "guilherme-fath-locale";

function browserLocale(): "en" | "pt" | "es" {
  const preferred = navigator.languages.length
    ? navigator.languages
    : [navigator.language];

  for (const language of preferred) {
    const locale = language.toLowerCase().split("-")[0];
    if (isLocale(locale)) return locale;
  }

  return defaultLocale;
}

export function LocaleDetector() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const currentLocale = localeFromPathname(pathname);
    document.documentElement.lang = currentLocale;

    if (currentLocale !== defaultLocale) return;

    const storedLocale = window.localStorage.getItem(localeStorageKey);
    const preferredLocale =
      storedLocale && isLocale(storedLocale) ? storedLocale : browserLocale();

    if (preferredLocale !== defaultLocale) {
      router.replace(localePath(pathname, preferredLocale), { scroll: false });
    }
  }, [pathname, router]);

  return null;
}
