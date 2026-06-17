import Image from "next/image";

import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";

const values = [
  "Integrity",
  "Professionalism",
  "Accountability",
  "Quality",
  "Local Knowledge",
  "Long-term Partnership",
];

export default function About() {
  return (
    <section className="py-[clamp(72px,10vw,132px)] bg-paper" id="about">
      <div className="w-full max-w-(--container-max) mx-auto px-(--gutter) grid grid-cols-[1.05fr_1fr] gap-[clamp(40px,6vw,88px)] items-center [@media(max-width:880px)]:grid-cols-1 [@media(max-width:880px)]:gap-14">
        {/* Media column */}
        <Reveal className="relative [@media(max-width:880px)]:max-w-115">
          <div className="aspect-[4/5] rounded-[var(--radius)] overflow-hidden relative bg-mist-2">
            <Image
              src="/about-the-group-1.jpeg"
              alt="About the group"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute -right-7 -bottom-7 w-[52%] aspect-[4/3] rounded-[var(--radius)] overflow-hidden border-4 border-paper bg-mist-2 [@media(max-width:880px)]:right-0">
            <Image
              src="/about-the-group-2.jpeg"
              alt="Shangrila Group Nepal"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute -left-7 top-10 bg-navy text-white p-[22px_26px] rounded-[var(--radius)] shadow-[0_30px_60px_-30px_rgba(16,42,67,0.6)] z-2">
            <div className="font-serif text-[2.4rem] text-gold-soft leading-none">06</div>
            <div className="text-[0.78rem] text-white/75 mt-1.5 tracking-[0.02em]">
              Divisions, one
              <br />
              unified standard
            </div>
          </div>
        </Reveal>

        {/* Body column */}
        <Reveal delay={1}>
          <Eyebrow>About the Group</Eyebrow>
          <h2 className="font-serif text-[clamp(2rem,3.8vw,3.1rem)] font-normal leading-[1.1] tracking-[-0.01em] text-navy mt-4.5">
            One group, built on trust and Nepali enterprise
          </h2>
          <p className="text-ink-muted leading-[1.7] mt-5.5">
            Shangrila Group Nepal is a diversified business group bringing together six specialised
            divisions under a single, accountable management structure. From hospitality and real
            estate to construction, manpower, financial and legal services, we combine deep local
            market knowledge with disciplined, international-standard delivery.
          </p>
          <p className="text-ink-muted leading-[1.7] mt-5.5">
            Our purpose is simple: to build durable businesses, create meaningful opportunities, and
            contribute to Nepal&apos;s long-term growth — through partnerships that endure.
          </p>

          <div className="grid grid-cols-2 gap-4 mt-8 [@media(max-width:460px)]:grid-cols-1">
            <div className="border border-line rounded-[var(--radius)] p-6.5 bg-mist">
              <h4 className="font-mono text-[0.72rem] tracking-[0.2em] uppercase text-gold-deep font-medium">
                Our Mission
              </h4>
              <p className="mt-3 text-[0.96rem] text-ink-muted">
                To deliver professional, reliable services across industries that strengthen
                businesses, communities, and the Nepali economy.
              </p>
            </div>
            <div className="border border-line rounded-[var(--radius)] p-6.5 bg-mist">
              <h4 className="font-mono text-[0.72rem] tracking-[0.2em] uppercase text-gold-deep font-medium">
                Our Vision
              </h4>
              <p className="mt-3 text-[0.96rem] text-ink-muted">
                To be Nepal&apos;s most trusted diversified group, recognised for integrity,
                quality, and lasting partnerships.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-7">
            {values.map((v) => (
              <span
                key={v}
                className="text-[0.82rem] py-[0.5em] px-[1.1em] border border-line rounded-full text-ink bg-white"
              >
                <b className="text-gold-deep font-semibold">·</b> {v}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
