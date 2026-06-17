import Image from "next/image";

import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { divisions } from "@/lib/data/divisions";

export default function Divisions() {
  return (
    <section className="py-[clamp(72px,10vw,132px)] bg-mist" id="divisions">
      <div className="w-full max-w-(--container-max) mx-auto px-(--gutter)">
        <Reveal>
          <SectionHead
            eyebrow="Our Businesses"
            heading="Six divisions. One trusted group."
            description="Each division operates with specialist expertise and shared standards of service — so clients work with one partner across many needs."
            center
          />
        </Reveal>

        <div className="grid grid-cols-3 gap-6.5 [@media(max-width:980px)]:grid-cols-2 [@media(max-width:620px)]:grid-cols-1">
          {divisions.map((div, i) => (
            <Reveal
              key={div.id}
              delay={(i % 3) as 0 | 1 | 2}
              className="group bg-white border border-line rounded-(--radius) overflow-hidden flex flex-col transition-[transform,box-shadow,border-color] duration-500 ease-(--ease) hover:shadow-[0_40px_70px_-45px_rgba(16,42,67,0.55)] hover:border-transparent"
            >
              <div className="relative aspect-[16/11] overflow-hidden">
                <span className="absolute top-3.5 left-3.5 z-2 font-mono text-[0.7rem] tracking-[0.1em] text-white/90 bg-navy/55 py-1 px-2 rounded-[2px]">
                  {div.index}
                </span>
                <div className="relative w-full h-full overflow-hidden transition-transform duration-800 ease-(--ease) group-hover:scale-105">
                  <Image
                    src={`/divisions/${i + 1}.png`}
                    alt={div.name}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="p-7 flex flex-col flex-1">
                <h3 className="font-serif text-[clamp(1.3rem,2vw,1.7rem)] font-medium leading-[1.2] tracking-[-0.01em] text-navy">
                  {div.name}
                </h3>
                <p className="mt-3 text-ink-muted text-[0.95rem]">{div.description}</p>
                <ul className="mt-4.5 flex flex-wrap gap-[7px] pb-2">
                  {div.services.map((s) => (
                    <li
                      key={s}
                      className="text-[0.78rem] text-ink-muted py-[0.34em] px-[0.7em] bg-mist rounded-[3px]"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-5.5 border-t border-line-soft">
                  <a
                    href={div.href}
                    className="group/lnk inline-flex items-center gap-[0.4em] font-mono text-[0.75rem] tracking-[0.1em] uppercase text-navy"
                  >
                    Learn more{" "}
                    <span className="text-gold-deep transition-transform duration-400 ease-(--ease) group-hover/lnk:translate-x-1">
                      →
                    </span>
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
