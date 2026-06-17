import Reveal from "@/components/ui/Reveal";
import { GlanceStat } from "@/lib/types";

const stats: GlanceStat[] = [
  { value: "06", label: "Business divisions under one trusted group" },
  { value: "06", label: "Industries served across Nepal" },
  { value: "01", label: "Integrated management & shared values" },
  { value: "KTM", label: "Headquartered in Kathmandu, Nepal" },
];

const itemClass = (i: number): string =>
  [
    "py-[clamp(34px,4vw,52px)] px-7 [@media(max-width:760px)]:py-7.5 [@media(max-width:760px)]:px-4.5",
    i > 0 ? "border-l border-white/10" : "",
    i === 0
      ? "[@media(max-width:760px)]:border-l-0 [@media(max-width:760px)]:pl-0"
      : i === 1
        ? "[@media(max-width:760px)]:border-l-0"
        : i === 2
          ? "[@media(max-width:760px)]:border-l-0 [@media(max-width:760px)]:border-t [@media(max-width:760px)]:border-white/10 [@media(max-width:760px)]:pl-0"
          : "[@media(max-width:760px)]:border-l-0 [@media(max-width:760px)]:border-t [@media(max-width:760px)]:border-white/10",
  ]
    .filter(Boolean)
    .join(" ");

export default function GlanceBar() {
  return (
    <section className="bg-navy text-white" aria-label="At a glance">
      <div className="w-full max-w-(--container-max) mx-auto px-(--gutter) grid grid-cols-4 [@media(max-width:760px)]:grid-cols-2">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={(i % 4) as 0 | 1 | 2 | 3} className={itemClass(i)}>
            <div className="font-serif text-[clamp(2.4rem,4vw,3.4rem)] text-gold-soft leading-none">
              {stat.value}
            </div>
            <div className="mt-3 text-[0.86rem] text-white/70 tracking-[0.02em]">{stat.label}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
