export const locales = ["en", "pt", "es"] as const;
export const localizedLocales = ["pt", "es"] as const;

export type Locale = (typeof locales)[number];
export type LocalizedLocale = (typeof localizedLocales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function isLocalizedLocale(value: string): value is LocalizedLocale {
  return localizedLocales.includes(value as LocalizedLocale);
}

export function localeFromPathname(pathname: string): Locale {
  const segment = pathname.split("/").filter(Boolean)[0];
  return segment && isLocalizedLocale(segment) ? segment : defaultLocale;
}

export function stripLocaleFromPathname(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);

  if (segments[0] && isLocalizedLocale(segments[0])) {
    segments.shift();
  }

  return segments.length ? `/${segments.join("/")}` : "/";
}

export function localePath(pathname: string, locale: Locale): string {
  const basePath = stripLocaleFromPathname(pathname);

  if (locale === defaultLocale) return basePath;
  return basePath === "/" ? `/${locale}` : `/${locale}${basePath}`;
}

export function localizedLocaleParams() {
  return localizedLocales.map((locale) => ({ locale }));
}

export function localizedProjectParams(slugs: readonly string[]) {
  return localizedLocales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug })),
  );
}
