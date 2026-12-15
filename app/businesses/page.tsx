import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Businesses",
  description:
    "Real estate, hospitality, legal services, construction & design, and commercial properties under Shangrila Group Nepal.",
  alternates: { canonical: "/businesses" },
};

export default function BusinessesPage() {
  return (
    <>
      <section className="bg-brand px-5 pt-28 pb-16 text-center sm:px-8 sm:pt-32 sm:pb-24 md:py-32">
        <div className="mx-auto max-w-7xl">
          <span className="section-label mb-4 block">Business Ecosystem</span>
          <h1 className="font-display mb-6 text-3xl font-bold tracking-tighter text-white sm:mb-8 sm:text-5xl md:text-7xl lg:text-8xl">
            Our Diversified Interests
          </h1>
          <div className="mx-auto mb-6 h-px w-16 bg-gold sm:mb-8 sm:w-24" />
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg md:text-xl">
            Building opportunities through real estate, hospitality, construction and associated
            professional services across Nepal.
          </p>
        </div>
      </section>

      <section className="border-b border-brand/5 px-5 py-14 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <div>
              <span className="section-label mb-4 block">Primary Sector</span>
              <h2 className="font-display mb-6 text-3xl font-bold leading-[1.02] text-brand sm:text-4xl md:text-6xl md:leading-[0.95]">
                Real Estate &amp; Development
              </h2>
              <div className="border-l-2 border-gold bg-brand/[0.05] p-4">
                <p className="mb-1 text-xs font-bold tracking-widest text-brand/40 uppercase">
                  Key Project
                </p>
                <p className="text-sm font-semibold text-brand">Shangrila Apartments (Swayambhu)</p>
                <p className="mt-1 text-[10px] tracking-wide text-brand/50 uppercase">
                  Royal International Hospitality Pvt. Ltd.
                </p>
              </div>
            </div>
            <p className="text-lg leading-relaxed text-brand/70">
              A project by Shangrila Group Nepal in Sano Bharyang, Swayambhu. Landowner and
              implementing company: Royal International Hospitality Pvt. Ltd.
            </p>
            <Link
              href="/projects/shangrila-apartments"
              className="cta-primary px-7 py-2.5 text-[11px]"
            >
              Explore Apartments
            </Link>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden shadow-2xl lg:col-span-7">
            <Image
              src="/projects/shangrila-apartments/exterior-day.jpg"
              alt="Shangrila Apartments exterior"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-brand px-5 py-14 text-white sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-12">
          <div className="relative order-2 aspect-[4/5] overflow-hidden shadow-2xl lg:order-1 lg:col-span-7">
            <Image
              src="/projects/shangrila-hotel/render-01.jpeg"
              alt="Shangrila Hotel visualization"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
          <div className="order-1 space-y-8 lg:order-2 lg:col-span-5">
            <div>
              <span className="section-label mb-4 block">Lifestyle Brand</span>
              <h2 className="font-display mb-6 text-3xl font-bold leading-[1.02] sm:text-4xl md:text-6xl md:leading-[0.95]">
                Hospitality &amp; Management
              </h2>
              <div className="border-l-2 border-gold bg-white/5 p-4">
                <p className="mb-1 text-xs font-bold tracking-widest text-white/40 uppercase">
                  Operating Entity
                </p>
                <p className="text-sm font-semibold">Shangrila Hotel Pvt. Ltd.</p>
                <p className="mt-1 text-[10px] tracking-wide text-white/50 uppercase">
                  Upcoming 5-Star Destination, Baluwatar
                </p>
              </div>
            </div>
            <p className="text-lg leading-relaxed text-white/70">
              Shangrila Hotel is an upcoming five-star destination in Baluwatar. Dedicated site:
              shangrilahotel.com. Room bookings are not offered on this Group website.
            </p>
            <a
              href={site.hotelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-primary px-7 py-2.5 text-[11px]"
            >
              Visit Hotel Website
            </a>
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-white px-5 py-14 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <div>
              <span className="section-label mb-4 block">Infrastructure</span>
              <h2 className="font-display mb-6 text-3xl font-bold leading-[1.02] text-brand sm:text-4xl md:text-6xl md:leading-[0.95]">
                Construction &amp; Architectural Design
              </h2>
            </div>
            <p className="text-lg leading-relaxed text-brand/70">
              Construction and design capabilities. Public portfolio is added when photographs,
              descriptions and the Group’s role are verified.
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-bold tracking-widest text-brand/40 uppercase">
              <span>Structural Engineering</span>
              <span>Interior Architecture</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 lg:col-span-7">
            <div className="aspect-square bg-brand/[0.05]" />
            <div className="aspect-square bg-brand/[0.05]" />
          </div>
        </div>
      </section>

      <section className="bg-brand-deep px-5 py-14 text-white sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex aspect-[16/10] flex-col items-center justify-center border border-white/10 bg-brand p-12 text-center sm:p-16">
              <span className="mb-4 text-6xl text-gold/20" aria-hidden>
                ⚖
              </span>
              <p className="section-label">Professional Integrity</p>
            </div>
          </div>
          <div className="space-y-8 lg:col-span-5">
            <div>
              <span className="section-label mb-4 block">Associated Practice</span>
              <h2 className="font-display mb-6 text-3xl font-bold leading-[1.02] sm:text-4xl md:text-6xl md:leading-[0.95]">
                Legal Professional Services
              </h2>
              <div className="border-l-2 border-gold bg-white/5 p-4">
                <p className="mb-1 text-xs font-bold tracking-widest text-white/40 uppercase">
                  Partner Firm
                </p>
                <p className="text-sm font-semibold">Shree Jana Sewa Law Firm</p>
              </div>
            </div>
            <p className="text-lg leading-relaxed text-white/70">
              Presented as an associated professional brand. Firm content is published after
              confirmation and firm approval.
            </p>
            <Link href="/law-firm" className="cta-primary px-7 py-2.5 text-[11px]">
              View Firm Profile
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-gold-highlight px-5 py-14 text-brand sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <div>
              <span className="section-label-brand mb-4 block">Corporate Assets</span>
              <h2 className="font-display mb-6 text-3xl font-bold leading-[1.02] sm:text-4xl md:text-6xl md:leading-[0.95]">
                Commercial Real Estate
              </h2>
            </div>
            <p className="text-lg leading-relaxed text-brand/70">
              Included only where the Group confirms the property, relationship and public details.
            </p>
            <Link href="/contact" className="cta-primary px-7 py-2.5 text-[11px]">
              Inquire
            </Link>
          </div>
          <div className="flex aspect-[16/9] flex-col items-center justify-center  bg-brand/5 p-10 text-center lg:col-span-7">
            <h3 className="font-display text-2xl font-bold sm:text-3xl">
              Strategic spaces for the future economy.
            </h3>
            <p className="mt-4 text-sm text-brand/55">
              Details published after Group confirmation.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
