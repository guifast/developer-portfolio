import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExperiencePageContent } from "@/app/experience/page";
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
    title: translate(locale, "Experience"),
    description: translate(
      locale,
      "Experience timeline for Guilherme Fath across product engineering, technical support and marketing operations.",
    ),
    path: "/experience",
    locale,
  });
}

export default async function LocalizedExperiencePage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocalizedLocale(locale)) notFound();
  return <ExperiencePageContent locale={locale} />;
}
