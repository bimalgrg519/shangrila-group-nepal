import type { Metadata } from "next";

import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${site.name}.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy policy" />
      <section className="px-5 py-14 sm:px-6">
        <div className="mx-auto max-w-3xl space-y-4 text-sm leading-relaxed text-muted">
          <p>
            {site.name} operates {site.url}. This page covers personal information sent through
            inquiry forms and contact channels.
          </p>
          <p>
            We receive the name, phone, optional email, message and consent you submit, and use it
            only to respond to that inquiry.
          </p>
          <p>
            Details may be passed to the relevant project or associated professional team. We do not
            sell personal information.
          </p>
          <p>
            Questions:{" "}
            <a className="text-brand underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>{" "}
            or {site.address}.
          </p>
          <p className="text-muted/80">Final legal wording will replace this stub when approved.</p>
        </div>
      </section>
    </>
  );
}
