import type { Metadata } from "next";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { SectionHeader } from "@/components/SectionHeader";
import type { Locale } from "@/i18n/config";
import { translate } from "@/i18n/translations";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Experience",
  description:
    "Experience timeline for Guilherme Fath across product engineering, technical support and marketing operations.",
  path: "/experience",
});

export function ExperiencePageContent({ locale = "en" }: { locale?: Locale }) {
  return (
    <section className="section">
      <div className="container">
        <SectionHeader
          eyebrow={translate(locale, "Experience")}
          title={translate(locale, "Engineering shaped by real service work.")}
          description={translate(
            locale,
            "Before building products, I worked close to users, support requests, sales teams and day-to-day business problems.",
          )}
        />
        <ExperienceTimeline locale={locale} />
      </div>
    </section>
  );
}

export default function ExperiencePage() {
  return <ExperiencePageContent />;
}
