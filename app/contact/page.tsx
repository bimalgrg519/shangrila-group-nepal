import type { Metadata } from "next";
import Link from "next/link";

import { InquiryForm } from "@/components/InquiryForm";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${site.name} at ${site.address}. Phone ${site.phones[0].label}, email ${site.email}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const mapQuery = encodeURIComponent("Baluwatar-04, Kathmandu, Nepal");

  return (
    <>
      <PageHero
        title="Contact"
        description="Corporate office in Baluwatar. Use the apartments or law firm forms for those inquiries."
      />

      <section className="px-5 py-14 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-xl font-semibold text-brand">Office</h2>
            <address className="mt-4 space-y-2 text-sm text-muted not-italic">
              <p className="font-medium text-brand">{site.name}</p>
              <p>{site.address}</p>
              {site.phones.map((phone) => (
                <p key={phone.href}>
                  <a href={phone.href} className="text-brand underline">
                    {phone.label}
                  </a>
                </p>
              ))}
              <p>
                <a href={`mailto:${site.email}`} className="text-brand underline">
                  {site.email}
                </a>
              </p>
            </address>

            <div className="mt-6 space-y-2 text-sm text-muted">
              <p>
                Apartments:{" "}
                <Link
                  href="/projects/shangrila-apartments#register"
                  className="text-brand underline"
                >
                  registration form
                </Link>
              </p>
              <p>
                Law firm:{" "}
                <Link href="/law-firm" className="text-brand underline">
                  inquiry form
                </Link>
              </p>
            </div>

            <div className="mt-8 aspect-[16/10] overflow-hidden border border-line bg-line">
              <iframe
                title="Map of Baluwatar-04, Kathmandu"
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <InquiryForm intent="corporate" />
        </div>
      </section>
    </>
  );
}
