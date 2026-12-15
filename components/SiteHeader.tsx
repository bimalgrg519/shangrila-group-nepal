"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { nav, site } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuFor, setMenuFor] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const open = menuFor === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const frosted = scrolled || open;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`site-header-bar pointer-events-auto mx-auto max-w-7xl overflow-hidden rounded-xl ${
          frosted ? "is-frosted" : ""
        }`}
      >
        <div className="site-header-frost" aria-hidden />
        <div className="relative flex h-[4.25rem] items-center justify-between gap-3 px-3 sm:h-20 sm:px-5 lg:px-6">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-3"
            onClick={() => setMenuFor(null)}
          >
            <Image
              src="/brand/logo-group.png"
              alt={`${site.name} logo`}
              width={144}
              height={144}
              className="size-14 shrink-0 rounded-full object-cover sm:size-[4.25rem]"
              priority
            />
          </Link>

          <nav className="hidden items-center gap-6 lg:flex xl:gap-8" aria-label="Primary">
            {nav.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`site-header-link relative text-[11px] font-bold tracking-[0.14em] uppercase xl:text-xs ${
                    active ? "is-active" : ""
                  }`}
                >
                  {item.label}
                  {active ? (
                    <span
                      className="absolute -bottom-2 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-gold"
                      aria-hidden
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Link
              href="/contact"
              className="cta-primary hidden px-5 py-2 text-[11px] md:inline-flex lg:px-7 lg:py-2.5"
            >
              Inquire Now
            </Link>
            <button
              type="button"
              className="site-header-menu inline-flex size-10 items-center justify-center rounded-full lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setMenuFor(open ? null : pathname)}
            >
              <span aria-hidden className="text-lg leading-none">
                {open ? "×" : "☰"}
              </span>
            </button>
          </div>
        </div>

        {open ? (
          <div id="mobile-nav" className="relative border-t border-brand/10 px-5 pb-5 lg:hidden">
            <nav className="flex flex-col gap-0.5 pt-2" aria-label="Mobile">
              {nav.map((item) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`py-2.5 text-sm tracking-wide uppercase ${
                      active ? "font-bold text-gold-deep" : "text-brand/80"
                    }`}
                    onClick={() => setMenuFor(null)}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                className="cta-primary mt-3 px-7 py-2.5 text-[11px] md:hidden"
                onClick={() => setMenuFor(null)}
              >
                Inquire Now
              </Link>
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}
