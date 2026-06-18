import Image from "next/image";

import Reveal from "@/components/ui/Reveal";
import { newsArticles } from "@/lib/data/news";

export default function News() {
  return (
    <section className="py-[clamp(72px,10vw,132px)] bg-mist" id="news">
      <div className="w-full max-w-(--container-max) mx-auto px-(--gutter)">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 flex-wrap mb-13">
          <Reveal>
            <span className="inline-flex items-center gap-[0.6em] font-mono text-[0.72rem] tracking-[0.18em] uppercase font-normal text-gold-deep">
              <span className="inline-block w-7 h-px bg-gold shrink-0" aria-hidden="true" />
              News &amp; Insights
            </span>
            <h2 className="font-serif text-[clamp(2rem,3.8vw,3.1rem)] font-normal leading-[1.1] tracking-[-0.01em] text-navy mt-4.5">
              Updates from the group
            </h2>
          </Reveal>
          <a
            href="/news"
            className="group/more inline-flex items-center gap-[0.4em] font-mono text-[0.75rem] tracking-[0.1em] uppercase text-navy"
          >
            All insights{" "}
            <span className="text-gold-deep transition-transform duration-400 ease-(--ease) group-hover/more:translate-x-1">
              →
            </span>
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6.5 max-w-130 sm:max-w-none">
          {newsArticles.map((article, i) => (
            <Reveal
              key={article.id}
              delay={(i % 3) as 0 | 1 | 2}
              className="bg-white border border-line rounded-(--radius) overflow-hidden transition-[transform,box-shadow] duration-400 ease-(--ease) hover:shadow-[0_40px_70px_-45px_rgba(16,42,67,0.5)]"
            >
              <div className="aspect-[16/10] overflow-hidden relative bg-mist-2">
                <Image
                  src={article.img}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-(--ease) hover:scale-105"
                  sizes="(max-width: 880px) 100vw, 33vw"
                />
              </div>
              <div className="p-6.5">
                <div className="flex gap-3.5 items-center font-mono text-[0.7rem] tracking-[0.1em] uppercase text-ink-faint">
                  <span className="text-gold-deep">{article.tag}</span>
                  <span>{article.date}</span>
                </div>
                <h3 className="font-serif text-[1.3rem] font-medium leading-[1.2] tracking-[-0.01em] text-navy mt-3.5">
                  {article.title}
                </h3>
                <p className="text-ink-muted leading-[1.7] mt-3 text-[0.94rem]">
                  {article.excerpt}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
