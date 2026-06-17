import Image from "next/image";

import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import { WhyItem } from "@/lib/types";

const items: WhyItem[] = [
  {
    num: "01",
    title: "Multiple industries, one trusted group",
    description:
      "Six divisions under a single accountable structure — one relationship for many needs.",
  },
  {
    num: "02",
    title: "Experienced management team",
    description: "Seasoned leadership across hospitality, construction, finance, and law.",
  },
  {
    num: "03",
    title: "Professional service delivery",
    description:
      "Clear processes, dependable timelines, and consistent standards on every engagement.",
  },
  {
    num: "04",
    title: "Strong local market knowledge",
    description: "Deep understanding of Nepal's regulatory, commercial, and cultural landscape.",
  },
  {
    num: "05",
    title: "Long-term business partnerships",
    description: "We invest in relationships designed to compound value over years, not months.",
  },
];

export default function WhyUs() {
  return (
    <section
      className="py-[clamp(72px,10vw,132px)] bg-navy-deep text-white relative overflow-hidden before:content-[''] before:absolute before:top-0 before:right-0 before:w-2/5 before:h-full before:bg-[linear-gradient(90deg,transparent,rgba(201,161,74,0.06))] before:pointer-events-none"
      id="why"
    >
      <div className="w-full max-w-(--container-max) mx-auto px-(--gutter)">
        <div className="grid grid-cols-[0.85fr_1.15fr] gap-[clamp(40px,6vw,80px)] items-start [@media(max-width:900px)]:grid-cols-1">
          {/* Left column */}
          <div>
            <Reveal className="max-w-170" style={{ marginBottom: 0 }}>
              <Eyebrow onDark>Why Choose Us</Eyebrow>
              <h2 className="font-serif text-[clamp(2rem,3.8vw,3.1rem)] font-normal leading-[1.1] tracking-[-0.01em] text-white mt-4.5">
                A partner built for the long term
              </h2>
              <p className="text-white/70 leading-[1.7] mt-5">
                Clients choose Shangrila Group for the rare combination of breadth, discipline, and
                genuine local insight.
              </p>
            </Reveal>

            <Reveal delay={2} className="relative mt-12 [@media(max-width:900px)]:max-w-[420px]">
              <div className="aspect-3/4 rounded-(--radius) overflow-hidden relative bg-mist-2">
                <Image
                  src="/why-choose-us.png"
                  alt="Why choose Shangrila Group"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="bg-gold text-navy-deep p-7.5 rounded-(--radius) -mt-15 ml-7.5 relative z-2 shadow-[0_40px_60px_-40px_rgba(0,0,0,0.6)]">
                <p className="font-serif text-[1.25rem] leading-[1.4] italic">
                  &ldquo;We measure success not by transactions, but by the partnerships that
                  outlast them.&rdquo;
                </p>
                <div className="font-mono text-[0.72rem] tracking-[0.12em] uppercase mt-4 text-navy opacity-70">
                  Chairman, Shangrila Group Nepal
                </div>
              </div>
            </Reveal>
          </div>

          {/* Why list */}
          <Reveal delay={1} className="grid gap-1">
            {items.map((item) => (
              <div
                key={item.num}
                className="grid grid-cols-[auto_1fr] gap-5.5 py-6.5 border-t border-white/10 items-start last:border-b last:border-white/10"
              >
                <div className="font-mono text-[0.8rem] text-gold-soft pt-1">{item.num}</div>
                <div>
                  <h4 className="font-serif text-[1.2rem] font-medium text-white">{item.title}</h4>
                  <p className="text-white/65 mt-2 text-[0.95rem]">{item.description}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
