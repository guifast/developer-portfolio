import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { isLocalizedLocale, localizedLocaleParams } from "@/i18n/config";

export const dynamicParams = false;

export function generateStaticParams() {
  return localizedLocaleParams();
}

export default async function LocalizedLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocalizedLocale(locale)) notFound();
  return children;
}
