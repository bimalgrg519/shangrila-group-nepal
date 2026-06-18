import Image from "next/image";

import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";

export default function Hero() {
  return (
    <section
      className="relative min-h-[80vh] sm:min-h-[90vh] lg:min-h-[96vh] flex items-end text-white overflow-hidden"
      id="top"
    >
      <div className="absolute inset-0 z-0">
        <Image
          alt="Kathmandu skyline"
          src="/hero-bg.png"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <div
        className="absolute inset-0 z-1"
        style={{
          background:
            "linear-gradient(180deg, rgba(10, 28, 48, 0.55) 0%, rgba(10, 28, 48, 0.35) 38%, rgba(10, 28, 48, 0.86) 100%), linear-gradient(90deg, rgba(10, 28, 48, 0.7) 0%, rgba(10, 28, 48, 0.1) 70%)",
        }}
      />

      <div className="relative z-[2] w-full max-w-(--container-max) mx-auto px-(--gutter) pb-8 sm:pb-12">
        <div className="max-w-[940px]">
          <Eyebrow onDark>A Diversified Nepali Business Group</Eyebrow>
          <h1 className="font-serif text-[2rem] sm:text-[2.75rem] md:text-[3.25rem] lg:text-[4rem] font-normal leading-[1.1] tracking-[-0.01em] text-white mt-6">
            Building Businesses.
            <br />
            Creating Opportunities.
            <br />
            <span className="text-gold-soft italic">Shaping Nepal&apos;s Future.</span>
          </h1>
          <p className="text-base sm:text-lg text-white/82 max-w-170 mt-6.5 leading-[1.65]">
            Shangrila Group Nepal operates across hospitality, real estate, construction, manpower,
            financial, and legal services — delivering local expertise to international standards.
          </p>
          <div className="flex flex-wrap gap-4 mt-10">
            <Button as="a" variant="gold" arrow href="#divisions">
              Explore Businesses
            </Button>
            <Button as="a" variant="ghost" href="#contact">
              Contact Us
            </Button>
          </div>
          <div className="flex items-center gap-[0.8em] mt-10 sm:mt-14 font-mono text-[0.68rem] tracking-[0.2em] uppercase text-white/55">
            <span className="w-[46px] h-px bg-white/30 relative overflow-hidden after:content-[''] after:absolute after:inset-0 after:w-2/5 after:bg-gold after:animate-[scroll-pulse_2.4s_cubic-bezier(0.22,1,0.36,1)_infinite] motion-reduce:after:animate-none" />
            Scroll to discover
          </div>
        </div>
      </div>
    </section>
  );
}
