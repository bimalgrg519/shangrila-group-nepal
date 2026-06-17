import Image from "next/image";

import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { Project } from "@/lib/types";

const projects: Project[] = [
  {
    id: "hospitality",
    tag: "Hospitality",
    title: "Resort & Hotel Portfolio",
    img: "/projects/1.jpeg",
    layout: "tall",
  },
  {
    id: "real-estate",
    tag: "Real Estate",
    title: "Residential Development",
    img: "/projects/2.jpeg",
    layout: "wide",
  },
  {
    id: "construction",
    tag: "Construction",
    title: "Infrastructure Project",
    img: "/projects/3.jpeg",
  },
  {
    id: "agro-tourism",
    tag: "Agro Tourism",
    title: "Cottage Retreat",
    img: "/projects/4.jpeg",
  },
  {
    id: "partnerships",
    tag: "Partnerships",
    title: "Business Collaborations",
    img: "/projects/5.jpeg",
    layout: "wide",
  },
];

export default function Projects() {
  return (
    <section className="py-[clamp(72px,10vw,132px)] bg-paper" id="projects">
      <div className="w-full max-w-(--container-max) mx-auto px-(--gutter)">
        <Reveal>
          <SectionHead
            eyebrow="Projects & Portfolio"
            heading="Selected work across our divisions"
            description="A glimpse of the hotels, developments, and partnerships our teams deliver."
            center
          >
            <div className="mt-6.5">
              <Button as="a" variant="outline" arrow href="/portfolio">
                View full portfolio
              </Button>
            </div>
          </SectionHead>
        </Reveal>

        <Reveal
          delay={1}
          className="grid grid-cols-4 auto-rows-[clamp(180px,16vw,240px)] gap-4 mt-[clamp(32px,4vw,52px)] [@media(max-width:900px)]:grid-cols-2 [@media(max-width:900px)]:auto-rows-[clamp(150px,22vw,220px)] [@media(max-width:520px)]:grid-cols-1 [@media(max-width:520px)]:auto-rows-[clamp(180px,55vw,260px)]"
        >
          {projects.map((proj) => (
            <div
              key={proj.id}
              className={[
                "relative rounded-(--radius) overflow-hidden",
                proj.layout === "tall" ? "row-span-2 [@media(max-width:900px)]:row-auto" : "",
                proj.layout === "wide" ? "col-span-2 [@media(max-width:520px)]:col-auto" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <Image
                src={proj.img}
                alt={proj.title}
                fill
                className="object-cover"
                sizes="(max-width: 520px) 100vw, (max-width: 900px) 50vw, 25vw"
              />
              <div className="absolute inset-0 p-5 bg-[linear-gradient(180deg,transparent_40%,rgba(10,28,48,0.82))] flex flex-col justify-end text-white">
                <div className="font-mono text-[0.66rem] tracking-[0.16em] uppercase text-gold-soft">
                  {proj.tag}
                </div>
                <div className="font-serif text-[1.25rem] mt-1">{proj.title}</div>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
