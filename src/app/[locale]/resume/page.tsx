import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResumePageContent } from "@/app/resume/page";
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
    title: translate(locale, "Resume"),
    description: translate(
      locale,
      "Web resume for Guilherme Fath, full-stack product engineer.",
    ),
    path: "/resume",
    locale,
  });
}

export default async function LocalizedResumePage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocalizedLocale(locale)) notFound();
  return <ResumePageContent locale={locale} />;
}
