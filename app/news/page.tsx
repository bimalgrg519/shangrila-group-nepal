import type { Metadata } from "next";
import Link from "next/link";

import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "News & Updates",
  description:
    "Approved project announcements, construction updates and corporate news from Shangrila Group Nepal.",
  alternates: { canonical: "/news" },
};

export default function NewsPage() {
  return (
    <>
      <PageHero
        title="News"
        description="Approved announcements only. Nothing unverified is posted here."
      />

      <section className="px-5 py-16 sm:px-6">
        <div className="mx-auto max-w-xl border border-brand/15 bg-gold-highlight p-8 text-center text-brand">
          <p className="font-medium">No updates published yet</p>
          <p className="mt-2 text-sm text-brand/70">
            Check back when the Group approves project or corporate news.
          </p>
          <Link href="/contact" className="cta-primary mt-6 px-7 py-2.5 text-[11px]">
            Contact the office
          </Link>
        </div>
      </section>
    </>
  );
}
