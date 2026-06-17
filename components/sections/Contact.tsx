"use client";

import { FormEvent, useState } from "react";

import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";

const divisions = [
  "Hospitality Management",
  "Real Estate",
  "Construction & Engineering",
  "Manpower Services",
  "Financial Services",
  "Legal Services",
  "General Inquiry",
];

const inputClass =
  "font-sans text-base text-ink py-[0.85em] px-4 border border-line rounded-(--radius) bg-white w-full outline-none transition-[border-color,box-shadow] duration-200 focus:border-gold focus:shadow-[0_0_0_3px_rgba(201,161,74,0.15)]";

const labelClass = "font-mono text-[0.68rem] tracking-[0.12em] uppercase text-ink-muted";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
    }, 800);
  };

  return (
    <section className="py-[clamp(72px,10vw,132px)] bg-paper" id="contact">
      <div className="w-full max-w-(--container-max) mx-auto px-(--gutter) grid grid-cols-[1fr_1.1fr] gap-[clamp(40px,6vw,80px)] [@media(max-width:880px)]:grid-cols-1">
        {/* Contact info */}
        <Reveal>
          <Eyebrow>Contact Us</Eyebrow>
          <h2 className="font-serif text-[clamp(2rem,3.8vw,3.1rem)] font-normal leading-[1.1] tracking-[-0.01em] text-navy mt-4.5">
            Let&apos;s build something lasting
          </h2>
          <p className="text-[clamp(1.05rem,1.5vw,1.22rem)] text-ink-muted leading-[1.7] mt-5.5">
            Whether you&apos;re exploring a partnership, a property, or a service across any of our
            divisions — our team is ready to help.
          </p>

          <div className="mt-10 grid gap-1">
            <div className="grid grid-cols-[auto_1fr] gap-5 py-5.5 border-t border-line items-start">
              <span className="w-10 h-10 border border-line rounded-full grid place-items-center text-gold-deep shrink-0">
                ⌖
              </span>
              <div>
                <div className={labelClass}>Head Office</div>
                <div className="mt-1 text-[1.05rem] text-navy font-medium">
                  Baluwatar-04, Kathmandu, Nepal
                </div>
              </div>
            </div>
            <div className="grid grid-cols-[auto_1fr] gap-5 py-5.5 border-t border-line items-start">
              <span className="w-10 h-10 border border-line rounded-full grid place-items-center text-gold-deep shrink-0">
                ☏
              </span>
              <div>
                <div className={labelClass}>Phone</div>
                <div className="mt-1 text-[1.05rem] text-navy font-medium">
                  <a href="tel:+9779712090849" className="hover:text-gold-deep">
                    +977 9712090849
                  </a>
                  &nbsp;·&nbsp;
                  <a href="tel:014500036" className="hover:text-gold-deep">
                    01-4500036
                  </a>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-[auto_1fr] gap-5 py-5.5 border-t border-b border-line items-start">
              <span className="w-10 h-10 border border-line rounded-full grid place-items-center text-gold-deep shrink-0">
                ✉
              </span>
              <div>
                <div className={labelClass}>Email</div>
                <div className="mt-1 text-[1.05rem] text-navy font-medium">
                  <a href="mailto:info@shangrilagroup.com.np" className="hover:text-gold-deep">
                    info@shangrilagroup.com.np
                  </a>
                </div>
              </div>
            </div>
          </div>

          <iframe
            className="mt-7 aspect-[16/7] rounded-(--radius) border border-line w-full block bg-mist-2"
            title="Map — Baluwatar, Kathmandu"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Baluwatar,+Kathmandu,+Nepal&z=14&output=embed"
          />
        </Reveal>

        {/* Contact form */}
        <Reveal
          delay={1}
          className="bg-mist border border-line rounded-(--radius) p-[clamp(28px,4vw,44px)]"
        >
          <h3 className="font-serif text-[1.5rem] font-medium text-navy">Send us an inquiry</h3>
          <p className="text-ink-muted mt-2 text-[0.95rem]">
            Fill in the form and our team will respond within one business day.
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-2 gap-4.5 mt-7 [@media(max-width:480px)]:grid-cols-1">
              <div className="flex flex-col gap-2">
                <label htmlFor="fname" className={labelClass}>
                  Full Name
                </label>
                <input
                  id="fname"
                  name="fname"
                  type="text"
                  placeholder="Your name"
                  required
                  className={inputClass}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className={labelClass}>
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@email.com"
                  required
                  className={inputClass}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="phone" className={labelClass}>
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+977 …"
                  className={inputClass}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="division" className={labelClass}>
                  Division of Interest
                </label>
                <select id="division" name="division" className={inputClass}>
                  {divisions.map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-2 col-span-2 [@media(max-width:480px)]:col-span-1">
                <label htmlFor="message" className={labelClass}>
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell us how we can help…"
                  required
                  className={`${inputClass} resize-y min-h-30`}
                />
              </div>
            </div>

            <div className="mt-6 flex items-center gap-5 flex-wrap">
              <Button type="submit" variant="navy" arrow disabled={loading || submitted}>
                {loading ? "Sending…" : "Submit Inquiry"}
              </Button>
              <p className="text-[0.82rem] text-ink-faint max-w-70">
                By submitting you agree to be contacted by Shangrila Group Nepal.
              </p>
            </div>

            {submitted && (
              <div
                className="mt-5 py-4 px-5 bg-[rgba(27,90,60,0.08)] border border-[rgba(27,90,60,0.3)] rounded-(--radius) text-[#1b5a3c] text-[0.92rem]"
                role="status"
              >
                ✓ Thank you — your inquiry has been received. Our team will be in touch shortly.
              </div>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
