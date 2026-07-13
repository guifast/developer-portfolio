import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectsPageContent } from "@/app/projects/page";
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
    title: translate(locale, "Selected Work"),
    description: translate(
      locale,
      "Selected SaaS, AI, CRM and vertical software case studies by Guilherme Fath.",
    ),
    path: "/projects",
    locale,
  });
}

export default async function LocalizedProjectsPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocalizedLocale(locale)) notFound();
  return <ProjectsPageContent locale={locale} />;
}
