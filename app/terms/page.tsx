import type { Metadata } from "next";

import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Disclaimer",
  description: `Terms and disclaimer for ${site.name}.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms & disclaimer" />
      <section className="px-5 py-14 sm:px-6">
        <div className="mx-auto max-w-3xl space-y-4 text-sm leading-relaxed text-muted">
          <p>
            Content on this site is general information about {site.name}, its projects and
            associated brands. It is not a contractual offer unless stated in a signed agreement.
          </p>
          <p>
            Project details can change. Do not rely on unpublished prices, completion dates,
            facilities, ownership claims or returns. Shangrila Apartments and Shangrila Hotel are
            upcoming projects; the hotel has a separate website.
          </p>
          <p>
            Royal International Hospitality Pvt. Ltd. is the landowner and implementing company for
            Shangrila Apartments. Shangrila Hotel Pvt. Ltd. is the registered company and owner for
            Shangrila Hotel.
          </p>
          <p>
            Information about Shree Jana Sewa Law Firm does not create an advocate–client
            relationship.
          </p>
          <p className="text-muted/80">Final legal wording will replace this stub when approved.</p>
        </div>
      </section>
    </>
  );
}
