import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ApartmentsInventory } from "@/components/ApartmentsExplorer";
import { InquiryForm } from "@/components/InquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { apartmentTotals, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shangrila Apartments | Swayambhu",
  description:
    "Upcoming residential project by Shangrila Group Nepal in Sano Bharyang, Swayambhu — 50+ apartments. Register your interest.",
  alternates: { canonical: "/projects/shangrila-apartments" },
  openGraph: {
    title: "Shangrila Apartments",
    description:
      "Upcoming residential project in Sano Bharyang, Swayambhu, Kathmandu. A Project by Shangrila Group Nepal.",
    images: [{ url: "/projects/shangrila-apartments/exterior-twilight.jpg" }],
  },
};

const faqs = [
  {
    q: "Where is the project?",
    a: "Sano Bharyang, Swayambhu, Kathmandu Metropolitan City – Ward No. 15, beside the Inner Ring Road near Swayambhu.",
  },
  {
    q: "Who is behind it?",
    a: "Shangrila Apartments is a project by Shangrila Group Nepal. Landowner and implementing company: Royal International Hospitality Pvt. Ltd.",
  },
  {
    q: "Is it completed?",
    a: "No. It is an upcoming residential project and is not presented as finished or operational.",
  },
  {
    q: "Are prices listed?",
    a: "Not on this site. Unit types and areas are shown below; ask the project team for commercial terms.",
  },
] as const;

export default function ApartmentsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ApartmentComplex",
          name: "Shangrila Apartments",
          description:
            "Upcoming residential project by Shangrila Group Nepal in Sano Bharyang, Swayambhu, Kathmandu.",
          url: `${site.url}/projects/shangrila-apartments`,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Sano Bharyang, Swayambhu",
            addressRegion: "Kathmandu",
            addressCountry: "NP",
          },
          numberOfAccommodationUnits: apartmentTotals.units,
        }}
      />

      <section className="relative flex min-h-[70svh] items-end overflow-hidden sm:min-h-[78svh]">
        <Image
          src="/projects/shangrila-apartments/exterior-twilight.jpg"
          alt="Shangrila Apartments exterior at twilight"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="scrim-hero absolute inset-0" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-28 pb-12 text-white sm:px-6 sm:pt-32 sm:pb-16">
          <Image
            src="/brand/logo-apartments.jpeg"
            alt="Shangrila Apartments logo"
            width={180}
            height={80}
            className="mb-4 h-auto w-28 bg-white/95 object-contain p-2 sm:mb-6 sm:w-40"
          />
          <h1 className="font-display text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl">
            Shangrila Apartments
          </h1>
          <p className="mt-3 text-sm text-white/75">
            A Project by Shangrila Group Nepal · Sano Bharyang, Swayambhu
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Upcoming {apartmentTotals.floors} residential building with {apartmentTotals.units}+
            apartments. Register interest for updates.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#inventory" className="cta-primary px-7 py-2.5 text-[11px]">
              Unit schedule
            </a>
            <a href="#register" className="cta-primary px-7 py-2.5 text-[11px]">
              Register interest
            </a>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold text-brand sm:text-4xl">Overview</h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              Located in Sano Bharyang, Swayambhu (Ward No. 15), beside the Inner Ring Road, with
              hill views. Implemented by Royal International Hospitality Pvt. Ltd.
            </p>
            <p className="mt-4 text-sm text-brand/80">
              {apartmentTotals.units}+ apartments · {apartmentTotals.floors} · about{" "}
              {apartmentTotals.projectAreaSqFt.toLocaleString()} sq.ft. project area · status:
              upcoming
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src="/projects/shangrila-apartments/exterior-day.jpg"
              alt="Shangrila Apartments daytime exterior"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <ApartmentsInventory faqs={faqs} />

      <section id="register" className="bg-gold-highlight px-6 py-20 text-brand">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold">Register your interest</h2>
            <p className="mt-4 text-base leading-relaxed text-brand/70">
              Leave your details for project information. Call{" "}
              <a
                className="font-semibold text-brand underline hover:text-brand-deep"
                href={site.phones[0].href}
              >
                {site.phones[0].label}
              </a>{" "}
              or{" "}
              <a
                className="font-semibold text-brand underline hover:text-brand-deep"
                href={site.phones[1].href}
              >
                {site.phones[1].label}
              </a>
              .
            </p>
            <p className="mt-4 text-sm text-brand/60">
              Implementing company: Royal International Hospitality Pvt. Ltd.
            </p>
            <Link href="/contact" className="cta-primary mt-6 px-7 py-2.5 text-[11px]">
              Corporate contact
            </Link>
          </div>
          <InquiryForm intent="apartments" />
        </div>
      </section>
    </>
  );
}
