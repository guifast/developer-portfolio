import type { Metadata } from "next";
import { ContactLinks } from "@/components/ContactLinks";
import { profile } from "@/content/profile";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Contact",
  description:
    "Contact Guilherme Fath about remote product engineering roles, contract work and custom software projects.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="overflow-hidden">
      <div className="container py-12 md:py-18 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow mb-5">Contact</p>
            <h1 className="text-balance font-display text-[clamp(3rem,7vw,6.2rem)] font-semibold leading-[0.92] tracking-normal text-white">
              Tell me what you need to build.
            </h1>
            <p className="mt-7 max-w-xl text-pretty text-xl leading-9 text-muted">
              I work with remote teams and companies on full-stack product
              engineering, from ongoing roles to focused projects and technical
              partnerships.
            </p>
            <div className="mt-9 grid gap-4 border-t border-border pt-6 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <p className="eyebrow mb-2">Location</p>
                <p className="font-semibold text-white">{profile.location}</p>
              </div>
              <div>
                <p className="eyebrow mb-2">Timezone</p>
                <p className="font-semibold text-white">{profile.timezone}</p>
              </div>
            </div>
          </div>

          <ContactLinks />
        </div>
      </div>
    </section>
  );
}
