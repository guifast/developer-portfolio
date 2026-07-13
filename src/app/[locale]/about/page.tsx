import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutPageContent } from "@/app/about/page";
import { isLocalizedLocale } from "@/i18n/config";
import { translate } from "@/i18n/translations";
import { createMetadata } from "@/lib/metadata";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocalizedLocale(locale)) return {};
  return createMetadata({
    title: translate(locale, "About"),
    description: translate(
      locale,
      "About Guilherme Fath, a full-stack product engineer based in Brazil.",
    ),
    path: "/about",
    locale,
  });
}

export default async function LocalizedAboutPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocalizedLocale(locale)) notFound();
  return <AboutPageContent locale={locale} />;
}
