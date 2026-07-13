import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomePageContent } from "@/app/page";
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
    description: translate(
      locale,
      "Full-stack product engineer helping companies and remote teams build reliable SaaS products, business systems and AI integrations.",
    ),
    path: "/",
    locale,
  });
}

export default async function LocalizedHomePage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocalizedLocale(locale)) notFound();
  return <HomePageContent locale={locale} />;
}
