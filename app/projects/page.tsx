import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Projects",
  description:
    "Shangrila Apartments, Shangrila Hotel and other confirmed projects associated with Shangrila Group Nepal.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        title="Projects"
        description="Confirmed projects only. Unverified properties stay off this page."
      />

      <section className="px-5 py-14 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
          <article>
            <div className="relative aspect-[16/10] overflow-hidden bg-line">
              <Image
                src="/projects/shangrila-apartments/exterior-day.jpg"
                alt="Shangrila Apartments exterior"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <h2 className="font-display mt-4 text-xl font-semibold text-brand">
              Shangrila Apartments
            </h2>
            <p className="mt-1 text-sm text-muted">Sano Bharyang, Swayambhu · Upcoming</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Residential project by Shangrila Group Nepal. Implemented by Royal International
              Hospitality Pvt. Ltd.
            </p>
            <Link
              href="/projects/shangrila-apartments"
              className="cta-primary mt-4 px-7 py-2.5 text-[11px]"
            >
              Project page
            </Link>
          </article>

          <article>
            <div className="relative aspect-[16/10] overflow-hidden bg-line">
              <Image
                src="/hero.png"
                alt="Shangrila Hotel exterior visualization"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <h2 className="font-display mt-4 text-xl font-semibold text-brand">Shangrila Hotel</h2>
            <p className="mt-1 text-sm text-muted">Baluwatar · Upcoming · Separate brand site</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Five-star hospitality project. Owner: Shangrila Hotel Pvt. Ltd. Room bookings are not
              offered here.
            </p>
            <a
              href={site.hotelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-primary mt-4 px-7 py-2.5 text-[11px]"
            >
              shangrilahotel.com
            </a>
          </article>
        </div>

        <div className="mx-auto mt-10 max-w-6xl border border-brand/15 bg-gold-highlight p-6 text-brand sm:p-8">
          <h2 className="font-medium">Pokhara & eco-tourism</h2>
          <p className="mt-2 max-w-2xl text-sm text-brand/70">
            The Group has indicated interests in Pokhara. Names, locations, status and photographs
            will be added after verification.
          </p>
        </div>
      </section>
    </>
  );
}
