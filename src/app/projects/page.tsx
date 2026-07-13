import type { Metadata } from "next";
import { ProjectFilters } from "@/components/ProjectFilters";
import { SectionHeader } from "@/components/SectionHeader";
import { projectFilters } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import { getLocalizedProjects } from "@/i18n/content";
import { localizeContent, translate } from "@/i18n/translations";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Selected Work",
  description:
    "Selected SaaS, AI, CRM and vertical software case studies by Guilherme Fath.",
  path: "/projects",
});

export function ProjectsPageContent({ locale = "en" }: { locale?: Locale }) {
  const localizedProjects = getLocalizedProjects(locale);
  const localizedFilters = localizeContent(locale, projectFilters);

  return (
    <section className="section">
      <div className="container">
        <SectionHeader
          eyebrow={translate(locale, "Work")}
          title={translate(
            locale,
            "Selected work, with the business context included.",
          )}
          description={translate(
            locale,
            "Four products across business management, gyms, real estate and loyalty. The focus is not just the interface, but the system behind it.",
          )}
        />
        <ProjectFilters
          locale={locale}
          projects={localizedProjects}
          filters={localizedFilters}
        />
        <section className="mt-14 rounded-lg border border-dashed border-border bg-surface p-6">
          <p className="eyebrow mb-3">{translate(locale, "Additional work")}</p>
          <h2 className="text-2xl font-semibold text-white">
            {translate(locale, "More work is being prepared.")}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
            {translate(
              locale,
              "Smaller tools, internal systems and experiments will be added here when the screenshots and business context are safe to publish.",
            )}
          </p>
        </section>
      </div>
    </section>
  );
}

export default function ProjectsPage() {
  return <ProjectsPageContent />;
}
