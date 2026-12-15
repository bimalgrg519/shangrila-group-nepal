import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `About ${site.name} — ${site.positioning}`,
  alternates: { canonical: "/about" },
};

const interests = [
  {
    title: "Real Estate & Construction",
    body: "Leading developments like Shangrila Apartments, Swayambhu.",
  },
  {
    title: "Hospitality",
    body: "Upcoming five-star luxury experiences in Baluwatar.",
  },
  {
    title: "Professional Services",
    body: "Associated with Shree Jana Sewa Law Firm for legal services.",
  },
] as const;

const foundations = ["Our Vision", "Our Mission", "Core Values"] as const;

const leadership = ["Executive Leadership", "Strategic Operations", "Board of Directors"] as const;

export default function AboutPage() {
  return (
    <>
      <section className="relative flex min-h-[50vh] items-center overflow-hidden sm:min-h-[60vh]">
        <Image
          src="/images/himalayan-sunrise.jpg"
          alt="Morning light over hills near Kathmandu Valley"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-brand/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand via-transparent to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-24 pb-12 sm:px-8 sm:pt-28 sm:pb-16">
          <div className="animate-reveal max-w-3xl">
            <div className="mb-4 flex items-center gap-3 sm:mb-6 sm:gap-4">
              <div className="h-px w-8 bg-gold sm:w-12" />
              <span className="section-label">Corporate Profile</span>
            </div>
            <h1 className="font-display text-3xl font-bold leading-[1.02] text-white sm:text-5xl md:text-7xl md:leading-[0.95]">
              Building Opportunities.
              <br />
              Creating Experiences.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:mt-8 sm:text-lg md:text-xl">
              {site.positioning}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid shadow-2xl lg:grid-cols-12">
            <div className="bg-brand p-8 text-white sm:p-12 md:p-20 lg:col-span-7">
              <h2 className="font-display mb-6 text-2xl font-bold leading-tight sm:mb-10 sm:text-3xl md:text-5xl">
                A Diversified Corporate Umbrella
              </h2>
              <div className="space-y-8 text-lg leading-relaxed text-white/70">
                <p>
                  Shangrila Group Nepal is the corporate umbrella for this website. We present the
                  Group’s business interests, projects, associated professional services and contact
                  information in one place.
                </p>
                <p>
                  Individual projects may use their own customer-facing names and may be carried out
                  through separately registered companies. Project pages show the registered company
                  where that applies.
                </p>
              </div>
              <div className="mt-10 flex flex-wrap gap-12 border-t border-white/10 pt-8">
                <div>
                  <p className="section-label">Headquarters</p>
                  <p className="mt-2 text-sm text-white/80">{site.address}</p>
                </div>
                <div>
                  <p className="section-label">Focus</p>
                  <p className="mt-2 text-sm text-white/80">Diversified interests</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col border-y border-brand/5 bg-[#f7f7f5] lg:col-span-5">
              {interests.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-1 flex-col justify-center border-b border-brand/5 px-8 py-10 last:border-b-0 sm:px-12"
                >
                  <h3 className="font-display text-xl font-bold text-brand">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-brand px-6 py-24 sm:px-8 sm:py-32">
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mb-16 text-center sm:mb-20">
            <span className="section-label mb-4 block">Our Foundation</span>
            <h2 className="font-display text-4xl font-bold text-white md:text-5xl">
              Principles of Excellence
            </h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {foundations.map((label) => (
              <div
                key={label}
                className="border border-white/10 bg-white/5 p-10 transition-all duration-500 hover:border-gold/50"
              >
                <div className="gold-divider mb-8 max-w-[4rem]" />
                <h3 className="font-display text-2xl font-bold text-white">{label}</h3>
                <p className="mt-5 text-sm leading-relaxed text-white/55">
                  Approved statement pending Group confirmation.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 flex flex-col justify-between gap-8 md:mb-20 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="section-label mb-4 block">Governance</span>
              <h2 className="font-display text-4xl font-bold text-brand md:text-5xl">
                Our Leadership
              </h2>
            </div>
            <p className="max-w-sm text-brand/60">
              Leadership and team profiles appear only after names, titles, biographies and photos
              are approved.
            </p>
          </div>
          <div className="grid gap-12 md:grid-cols-3">
            {leadership.map((label) => (
              <div key={label}>
                <div className="mb-8 flex aspect-[4/5] items-center justify-center border border-brand/5 bg-[#f0f0ee]">
                  <p className="px-6 text-center text-xs font-bold tracking-widest text-brand/30 uppercase">
                    Profile Pending Verification
                  </p>
                </div>
                <h3 className="font-display text-xl font-bold text-brand">{label}</h3>
                <p className="mt-2 text-sm text-muted">Pending Group approval</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gold-highlight px-5 py-14 text-brand sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center justify-between gap-8 p-8 text-center sm:gap-12 sm:p-12 md:flex-row md:p-20 md:text-left">
            <div className="max-w-2xl">
              <h2 className="font-display mb-4 text-2xl font-bold sm:mb-6 sm:text-3xl md:text-4xl">
                Explore Our Diversified Portfolio
              </h2>
              <p className="text-base text-brand/70 sm:text-lg">
                Discover how we are building opportunities across hospitality, real estate, and
                professional legal services.
              </p>
            </div>
            <Link
              href="/businesses"
              className="cta-primary whitespace-nowrap px-7 py-2.5 text-[11px]"
            >
              View Businesses
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
