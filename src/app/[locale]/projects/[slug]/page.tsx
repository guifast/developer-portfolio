import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCaseContent } from "@/app/projects/[slug]/page";
import { projects } from "@/content/projects";
import { isLocalizedLocale } from "@/i18n/config";
import { getLocalizedProject } from "@/i18n/content";
import { translate } from "@/i18n/translations";
import { createMetadata } from "@/lib/metadata";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocalizedLocale(locale)) return {};
  const project = getLocalizedProject(locale, slug);

  if (!project) {
    return createMetadata({
      title: translate(locale, "Project not found"),
      path: "/projects",
      locale,
    });
  }

  return createMetadata({
    title: project.name,
    description: project.summary,
    path: `/projects/${project.slug}`,
    image: project.cover,
    locale,
  });
}

export default async function LocalizedProjectCasePage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (!isLocalizedLocale(locale)) notFound();
  return <ProjectCaseContent locale={locale} slug={slug} />;
}
