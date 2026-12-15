import type { Metadata } from "next";
import Link from "next/link";

import { InquiryForm } from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "Shree Jana Sewa Law Firm",
  description:
    "Shree Jana Sewa Law Firm — associated professional legal services. Inquire for firm-approved information.",
  alternates: { canonical: "/law-firm" },
};

const pendingAreas = [
  "Practice area 01",
  "Practice area 02",
  "Practice area 03",
  "Practice area 04",
  "Practice area 05",
  "Practice area 06",
] as const;

export default function LawFirmPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-brand px-5 pt-28 pb-16 sm:px-8 sm:pt-44 sm:pb-28 md:pb-32">
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(var(--gold-core) 0.5px, transparent 0.5px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <span className="section-label mb-4 block sm:mb-6">
                Associated Professional Partner
              </span>
              <h1 className="font-display mb-5 text-3xl font-bold leading-[1.02] text-white sm:mb-8 sm:text-5xl md:text-7xl md:leading-[0.95]">
                Shree Jana Sewa
                <br />
                Law Firm
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-white/70 sm:text-xl">
                Associated professional partner. Content stays limited to verified, firm-approved
                information.
              </p>
            </div>
            <div className="lg:col-span-4">
              <div className="border border-white/10 bg-white/5 p-8 text-center">
                <p className="section-label">Firm Philosophy</p>
                <p className="font-display mt-6 text-2xl font-bold text-white/90">
                  “Justice with Professionalism”
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
            <div className="space-y-10">
              <div>
                <span className="section-label mb-4 block">Introduction</span>
                <h2 className="font-display text-4xl font-bold text-brand">
                  A Strategic Professional Partnership
                </h2>
              </div>
              <div className="space-y-6 text-lg leading-relaxed text-brand/70">
                <p>
                  Shree Jana Sewa Law Firm provides professional legal services. Until the Group
                  confirms the ownership arrangement, it is shown here as an associated professional
                  brand — not as a subsidiary of Shangrila Group Nepal.
                </p>
                <p>
                  Exact spelling, office address, practice areas and advocate profiles will be
                  published after confirmation and firm approval.
                </p>
              </div>
              <div className="flex items-center gap-4 pt-4">
                <div className="h-px w-12 bg-gold" />
                <span className="section-label-brand">Established Integrity</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {["Scope", "Counsel", "Compliance", "Advocacy"].map((label) => (
                <div
                  key={label}
                  className="flex aspect-square flex-col justify-center border border-brand/5 bg-brand/[0.03] p-6"
                >
                  <h3 className="font-display text-xl font-bold text-brand">{label}</h3>
                  <p className="mt-2 text-sm text-muted">Pending firm approval.</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-brand px-6 py-24 text-white sm:px-8 sm:py-32">
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-5">
              <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden border border-white/10 bg-white/5 p-12 text-center">
                <span className="text-8xl text-white/10" aria-hidden>
                  ◇
                </span>
                <div className="absolute inset-x-0 bottom-10 px-6">
                  <p className="section-label">Profile Visualization Pending</p>
                </div>
              </div>
            </div>
            <div className="space-y-6 lg:col-span-7">
              <span className="section-label block">Lead Counsel</span>
              <h2 className="font-display text-5xl font-bold">J.N. Paudel</h2>
              <p className="text-sm tracking-wide text-white/50 uppercase">
                Advocate · Legal lead (designation pending confirmation)
              </p>
              <div className="h-px w-24 bg-gold" />
              <p className="max-w-xl text-lg leading-relaxed text-white/70">
                Key person identified by the Group. Exact designation, qualifications, Bar Council
                details and biography publish only after confirmation.
              </p>
              <p className="text-sm text-white/40">
                *Full professional biography and registry credentials available upon verified
                professional request.
              </p>
              <Link href="#inquiry" className="cta-primary px-7 py-2.5 text-[11px]">
                Connect for Professional Inquiry
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 flex flex-col items-end justify-between gap-8 md:mb-20 md:flex-row">
            <div className="max-w-2xl">
              <span className="section-label mb-4 block">Specializations</span>
              <h2 className="font-display text-4xl font-bold text-brand">
                Comprehensive Legal Practice Areas
              </h2>
            </div>
            <div className="section-label-brand border-b border-brand/10 pb-2">
              Professional Service Scope
            </div>
          </div>
          <div className="grid gap-x-12 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {pendingAreas.map((label) => (
              <div key={label}>
                <div className="mb-6 flex items-center gap-4">
                  <div className="h-px flex-1 bg-brand/10" />
                </div>
                <h3 className="font-display mb-4 text-2xl font-bold text-brand">{label}</h3>
                <p className="text-sm leading-relaxed text-muted">
                  Published after the firm approves specialties for this website. No unverified
                  practice areas are listed.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="inquiry" className="bg-gold-highlight px-6 py-24 text-brand sm:px-8 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
            <div className="space-y-12 lg:col-span-5">
              <div className="space-y-6">
                <span className="section-label-brand mb-2 block">Inquiry</span>
                <h2 className="font-display text-4xl font-bold text-brand">Legal Consultation</h2>
                <p className="text-brand/60">
                  Submit a message for firm follow-up. Aggressive promotion and outcome guarantees
                  are not used on this site.
                </p>
              </div>
              <div className="space-y-6 border border-brand/10 bg-white p-8 sm:p-10">
                <h3 className="text-xs font-bold tracking-widest text-brand uppercase">
                  Professional Disclaimer
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  Website information is general only and does not create an advocate–client
                  relationship. Legal-professional advertising and solicitation in Nepal are subject
                  to professional rules. No outcome guarantees are offered.
                </p>
              </div>
              <Link href="/contact" className="cta-primary px-7 py-2.5 text-[11px]">
                Group corporate contact
              </Link>
            </div>
            <div className="lg:col-span-7">
              <InquiryForm intent="law" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
