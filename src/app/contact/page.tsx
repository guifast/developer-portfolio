import type { Metadata } from "next";
import { ContactLinks } from "@/components/ContactLinks";
import { profile } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import { translate } from "@/i18n/translations";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Contact",
  description:
    "Contact Guilherme Fath about remote product engineering roles, contract work and custom software projects.",
  path: "/contact",
});

export function ContactPageContent({ locale = "en" }: { locale?: Locale }) {
  return (
    <section className="overflow-hidden">
      <div className="container py-12 md:py-18 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow mb-5">{translate(locale, "Contact")}</p>
            <h1 className="text-balance font-display text-[clamp(3rem,7vw,6.2rem)] font-semibold leading-[0.92] tracking-normal text-white">
              {translate(locale, "Tell me what you need to build.")}
            </h1>
            <p className="mt-7 max-w-xl text-pretty text-xl leading-9 text-muted">
              {translate(
                locale,
                "I work with remote teams and companies on full-stack product engineering, from ongoing roles to focused projects and technical partnerships.",
              )}
            </p>
            <div className="mt-9 grid gap-4 border-t border-border pt-6 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <p className="eyebrow mb-2">{translate(locale, "Location")}</p>
                <p className="font-semibold text-white">
                  {translate(locale, profile.location)}
                </p>
              </div>
              <div>
                <p className="eyebrow mb-2">{translate(locale, "Timezone")}</p>
                <p className="font-semibold text-white">
                  {translate(locale, profile.timezone)}
                </p>
              </div>
            </div>
          </div>

          <ContactLinks locale={locale} />
        </div>
      </div>
    </section>
  );
}

export default function ContactPage() {
  return <ContactPageContent />;
}
