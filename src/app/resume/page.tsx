import Link from "next/link";
import type { Metadata } from "next";
import { ResumeButton } from "@/components/ResumeButton";
import { SectionHeader } from "@/components/SectionHeader";
import { createMetadata } from "@/lib/metadata";
import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import {
  getLocalizedCoreStack,
  getLocalizedExperiences,
  getLocalizedProjects,
} from "@/i18n/content";
import { translate } from "@/i18n/translations";

export const metadata: Metadata = createMetadata({
  title: "Resume",
  description: "Web resume for Guilherme Fath, full-stack product engineer.",
  path: "/resume",
});

export function ResumePageContent({ locale = "en" }: { locale?: Locale }) {
  const localizedExperiences = getLocalizedExperiences(locale);
  const localizedProjects = getLocalizedProjects(locale);
  const localizedStack = getLocalizedCoreStack(locale);

  return (
    <section className="section">
      <div className="container">
        <SectionHeader
          eyebrow={translate(locale, "Resume")}
          title={translate(
            locale,
            "Full-stack product engineer focused on SaaS, business systems and AI integrations.",
          )}
          description={translate(
            locale,
            "A web resume built from structured content, with the PDF version available for download.",
          )}
        >
          <div className="flex flex-wrap gap-3">
            <ResumeButton locale={locale} />
            <Link
              href={localePath("/resume", locale)}
              className="button-secondary"
            >
              {translate(locale, "View web version")}
            </Link>
          </div>
        </SectionHeader>
        <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
          <section className="rounded-lg border border-border bg-surface p-6">
            <h2 className="text-2xl font-semibold text-white">
              {translate(locale, "Experience")}
            </h2>
            <div className="mt-5 grid gap-5">
              {localizedExperiences.map((experience) => (
                <article key={experience.company}>
                  <p className="font-semibold text-white">{experience.role}</p>
                  <p className="mt-1 text-sm text-muted">
                    {experience.company} · {experience.period}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {experience.summary}
                  </p>
                </article>
              ))}
            </div>
          </section>
          <aside className="grid gap-6">
            <section className="rounded-lg border border-border bg-surface p-6">
              <h2 className="text-2xl font-semibold text-white">
                {translate(locale, "Selected projects")}
              </h2>
              <ul className="mt-5 grid gap-3">
                {localizedProjects.map((project) => (
                  <li key={project.slug}>
                    <Link
                      href={localePath(`/projects/${project.slug}`, locale)}
                      className="focus-ring rounded text-sm font-semibold text-white hover:text-accent-light"
                    >
                      {project.name}
                    </Link>
                    <p className="mt-1 text-xs text-muted">
                      {project.shortCategory}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
            <section className="rounded-lg border border-border bg-surface p-6">
              <h2 className="text-2xl font-semibold text-white">
                {translate(locale, "Stack")}
              </h2>
              <div className="mt-5 grid gap-3 text-sm text-muted">
                {localizedStack.map((group) => (
                  <p key={group.category}>
                    <span className="font-semibold text-white">
                      {group.category}:
                    </span>{" "}
                    {group.items.join(" · ")}
                  </p>
                ))}
              </div>
            </section>
            <section className="rounded-lg border border-dashed border-border bg-surface p-6">
              <h2 className="text-2xl font-semibold text-white">
                {translate(locale, "Education")}
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted">
                {translate(
                  locale,
                  "Reserved for verified education details when provided.",
                )}
              </p>
            </section>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default function ResumePage() {
  return <ResumePageContent />;
}
