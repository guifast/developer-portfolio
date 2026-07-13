import type { Metadata } from "next";
import { profile, siteUrl } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import { localePath, locales } from "@/i18n/config";

export const defaultTitle = "Guilherme Fath | Full-Stack Product Engineer";
export const defaultDescription =
  "Full-stack product engineer helping companies and remote teams build reliable SaaS products, business systems and AI integrations.";

export function absoluteUrl(path = "/") {
  return new URL(path, siteUrl).toString();
}

export function createMetadata({
  title,
  description = defaultDescription,
  path = "/",
  image = "/og-image.png",
  locale = "en",
}: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  locale?: Locale;
} = {}): Metadata {
  const socialTitle = title ? `${title} | ${profile.name}` : defaultTitle;
  const localizedPath = localePath(path, locale);
  const languageAlternates = Object.fromEntries(
    locales.map((item) => [item, absoluteUrl(localePath(path, item))]),
  );
  const openGraphLocales: Record<Locale, string> = {
    en: "en_US",
    pt: "pt_BR",
    es: "es_ES",
  };

  return {
    title: title ?? { absolute: defaultTitle },
    description,
    alternates: {
      canonical: absoluteUrl(localizedPath),
      languages: {
        ...languageAlternates,
        "x-default": absoluteUrl(path),
      },
    },
    openGraph: {
      title: socialTitle,
      description,
      url: absoluteUrl(localizedPath),
      siteName: profile.name,
      images: [{ url: absoluteUrl(image), width: 1200, height: 630 }],
      locale: openGraphLocales[locale],
      alternateLocale: locales
        .filter((item) => item !== locale)
        .map((item) => openGraphLocales[item]),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [absoluteUrl(image)],
    },
  };
}
