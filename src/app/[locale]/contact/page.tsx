import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactPageContent } from "@/app/contact/page";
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
    title: translate(locale, "Contact"),
    description: translate(
      locale,
      "Contact Guilherme Fath about remote product engineering roles, contract work and custom software projects.",
    ),
    path: "/contact",
    locale,
  });
}

export default async function LocalizedContactPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocalizedLocale(locale)) notFound();
  return <ContactPageContent locale={locale} />;
}
