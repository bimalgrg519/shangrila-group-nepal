import Image from "next/image";
import Link from "next/link";

import { JsonLd } from "@/components/JsonLd";
import { apartmentTotals, site } from "@/lib/site";

const businesses = [
  {
    title: "Real Estate Development",
    body: "Shangrila Apartments in Sano Bharyang, Swayambhu — a project by Shangrila Group Nepal.",
  },
  {
    title: "Construction & Design",
    body: "Building and design capabilities, published as verified material becomes available.",
  },
  {
    title: "Corporate Services",
    body: "Commercial property interests, shared only where the Group confirms public details.",
  },
] as const;

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: site.name,
          url: site.url,
          email: site.email,
          telephone: ["+9779712090849", "+97714500036"],
          address: {
            "@type": "PostalAddress",
            streetAddress: "Baluwatar-04",
            addressLocality: "Kathmandu",
            addressCountry: "NP",
          },
        }}
      />

      <section className="relative flex min-h-[100svh] items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/projects/shangrila-apartments/exterior-twilight.jpg"
            alt="Shangrila Apartments exterior at twilight, Swayambhu"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="scrim-hero absolute inset-0" />
        </div>
        <div className="relative z-10 w-full max-w-7xl px-5 pb-24 sm:px-8 sm:pb-36 md:pl-16 md:pr-8 lg:pl-28 lg:pb-44">
          <div className="animate-reveal max-w-4xl">
            <span className="section-label mb-4 block sm:mb-6">Established Excellence</span>
            <h1 className="font-display text-4xl font-bold leading-[1.02] text-white sm:text-5xl md:text-6xl lg:text-8xl lg:leading-[0.95]">
              Building Opportunities.
              <br />
              Creating Experiences.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:mt-8 sm:text-lg md:text-xl">
              {site.tagline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3 sm:mt-10 sm:gap-6">
              <Link href="/projects" className="cta-primary px-6 py-2.5 text-[11px] sm:px-7">
                Explore Projects
              </Link>
              <Link href="/contact" className="cta-primary px-6 py-2.5 text-[11px] sm:px-7">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="featured-project" className="bg-white px-5 py-16 sm:px-8 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-20">
            <div className="relative aspect-[16/10] overflow-hidden shadow-2xl lg:col-span-7">
              <Image
                src="/projects/shangrila-apartments/exterior-day.jpg"
                alt="Shangrila Apartments daytime exterior"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
            <div className="space-y-8 lg:col-span-5 lg:space-y-10">
              <div>
                <span className="section-label mb-4 block">Featured Development</span>
                <h2 className="font-display mb-4 text-3xl font-bold text-brand sm:mb-6 sm:text-4xl md:text-5xl">
                  Shangrila Apartments
                </h2>
                <p className="text-base leading-relaxed text-brand/70 sm:text-lg">
                  An upcoming residential project with more than {apartmentTotals.units} apartments
                  beside the Inner Ring Road near Swayambhu. A project by Shangrila Group Nepal,
                  implemented by Royal International Hospitality Pvt. Ltd.
                </p>
              </div>
              <div className="space-y-0">
                <div className="flex items-center gap-4 border-t border-brand/10 py-4">
                  <span className="text-2xl text-gold" aria-hidden>
                    ⌖
                  </span>
                  <span className="font-semibold tracking-wide">Sano Bharyang, Swayambhu</span>
                </div>
                <div className="flex items-center gap-4 border-t border-brand/10 py-4">
                  <span className="text-2xl text-gold" aria-hidden>
                    ✓
                  </span>
                  <span className="font-semibold tracking-wide">Upcoming premium residency</span>
                </div>
              </div>
              <Link
                href="/projects/shangrila-apartments#register"
                className="cta-primary px-7 py-2.5 text-[11px]"
              >
                Register Interest
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand px-5 py-16 text-white sm:px-8 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 sm:mb-16 sm:flex-row sm:items-end sm:justify-between lg:mb-20">
            <div>
              <span className="section-label mb-3 block sm:mb-4">Our Portfolio</span>
              <h2 className="font-display text-3xl font-bold sm:text-4xl md:text-6xl">
                Diversified Interests
              </h2>
            </div>
            <Link
              href="/businesses"
              className="text-base font-semibold text-gold hover:text-white sm:text-xl"
            >
              Full overview
            </Link>
          </div>
          <div>
            {businesses.map((item) => (
              <div
                key={item.title}
                className="business-row group flex flex-col justify-between gap-4 py-8 transition-all duration-300 hover:px-4 sm:gap-6 sm:py-10 md:flex-row md:items-center"
              >
                <div className="flex items-center gap-4 sm:gap-8">
                  <span className="text-2xl text-gold sm:text-3xl" aria-hidden>
                    ◆
                  </span>
                  <h3 className="font-display text-xl font-bold sm:text-2xl md:text-3xl">
                    {item.title}
                  </h3>
                </div>
                <p className="text-base text-white/50 sm:text-lg md:max-w-md">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-16 sm:px-8 sm:py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-6 sm:space-y-8">
            <span className="section-label inline-block border border-gold/30 px-3 py-1.5 sm:px-4">
              Associated Partner
            </span>
            <h2 className="font-display text-3xl font-bold leading-tight text-brand sm:text-4xl md:text-5xl">
              Shree Jana Sewa Law Firm
            </h2>
            <p className="text-base leading-relaxed text-brand/70 sm:text-xl">
              A professional associate of Shangrila Group Nepal. Firm profile, practice areas and
              advocate details are published only after confirmation and firm approval.
            </p>
            <Link href="/law-firm" className="cta-primary px-7 py-2.5 text-[11px]">
              Firm Profile
            </Link>
          </div>
          <div className="flex aspect-video items-center justify-center border-r-4 border-gold bg-brand/[0.05] p-8 text-center sm:p-16">
            <p className="font-display text-xl font-bold text-brand/40 sm:text-2xl md:text-3xl">
              Professional Integrity
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-brand/5 bg-white px-5 py-16 sm:px-8 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="group relative h-[22rem] overflow-hidden sm:h-[28rem] md:h-[37.5rem]">
            <Image
              src="/projects/shangrila-hotel/render-01.jpeg"
              alt="Shangrila Hotel architectural visualization"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-brand/40 p-5 text-center sm:p-8">
              <div className="max-w-2xl text-white">
                <span className="section-label mb-4 block sm:mb-6">Hospitality Interests</span>
                <h2 className="font-display mb-4 text-3xl font-bold sm:mb-8 sm:text-5xl md:text-6xl">
                  Shangrila Hotel
                </h2>
                <p className="mb-6 text-sm text-white/80 sm:mb-10 sm:text-lg">
                  Upcoming five-star hospitality project in Baluwatar. Owner: Shangrila Hotel Pvt.
                  Ltd. Room bookings are not taken on this Group site.
                </p>
                <a
                  href={site.hotelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-primary px-7 py-2.5 text-[11px]"
                >
                  Visit Hotel Site
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-gold-highlight px-5 py-16 text-center text-brand sm:px-8 sm:py-24 lg:py-32">
        <div className="relative z-10 mx-auto max-w-4xl">
          <h2 className="font-display mb-6 text-3xl font-bold sm:mb-10 sm:text-4xl md:text-5xl">
            A Legacy of Building Spaces &amp; Shaping Tomorrow
          </h2>
          <p className="mb-8 text-base leading-relaxed text-brand/70 sm:mb-12 sm:text-xl">
            {site.positioning}
          </p>
          <Link href="/about" className="cta-primary px-7 py-2.5 text-[11px]">
            Our Full Story
          </Link>
        </div>
      </section>
    </>
  );
}
