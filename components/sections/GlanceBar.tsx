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
    "py-7.5 sm:py-[clamp(34px,4vw,52px)] px-4.5 sm:px-7",
    i > 0 ? "border-l border-white/10" : "",
    i === 0
      ? "border-l-0 pl-0 sm:pl-7"
      : i === 1
        ? "border-l-0 sm:border-l"
        : i === 2
          ? "border-l-0 border-t border-white/10 pl-0 sm:border-l sm:border-t-0 sm:pl-7"
          : "border-l-0 border-t border-white/10 sm:border-l sm:border-t-0",
  ]
    .filter(Boolean)
    .join(" ");

export default function GlanceBar() {
  return (
    <section className="bg-navy text-white" aria-label="At a glance">
      <div className="w-full max-w-(--container-max) mx-auto px-(--gutter) grid grid-cols-2 sm:grid-cols-4">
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
