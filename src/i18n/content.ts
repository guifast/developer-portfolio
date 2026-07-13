import { experiences } from "@/content/experience";
import { projects } from "@/content/projects";
import { coreStack, engineeringScope } from "@/content/stack";
import type { Locale } from "@/i18n/config";
import { localizeContent } from "@/i18n/translations";

export function getLocalizedProjects(locale: Locale) {
  return localizeContent(locale, projects);
}

export function getLocalizedProject(locale: Locale, slug: string) {
  return getLocalizedProjects(locale).find((project) => project.slug === slug);
}

export function getLocalizedExperiences(locale: Locale) {
  return localizeContent(locale, experiences);
}

export function getLocalizedCoreStack(locale: Locale) {
  return localizeContent(locale, coreStack);
}

export function getLocalizedEngineeringScope(locale: Locale) {
  return localizeContent(locale, engineeringScope);
}
