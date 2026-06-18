"use client";

import { useEffect, useState } from "react";

import Brand from "@/components/ui/Brand";
import Button from "@/components/ui/Button";
import { navLinks } from "@/lib/data/nav";

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={[
        `fixed ${solid ? "top-0" : "top-10.5"} [@media(max-width:860px)]:top-0! left-0 right-0 z-40 border-b`,
        "transition-[border-color] duration-400 ease-(--ease)",
        solid ? "border-line" : "border-transparent",
      ].join(" ")}
      id="header"
    >
      {/* Backdrop layer: kept off the header itself so backdrop-blur doesn't
          turn <header> into a containing block for its fixed children (overlay, mobile nav) */}
      <div
        aria-hidden="true"
        className={[
          "absolute inset-0 -z-10",
          "transition-[background,box-shadow] duration-400 ease-(--ease)",
          solid ? "bg-white/97 backdrop-blur-[8px] shadow-[0_1px_0_var(--line)]" : "bg-transparent",
        ].join(" ")}
      />

      <div className="w-full max-w-(--container-max) mx-auto px-(--gutter)">
        <nav
          className="flex items-center justify-between min-h-16 sm:min-h-20 gap-4 sm:gap-6"
          aria-label="Primary"
        >
          <Brand onDark={!solid} />

          {/* Mobile overlay */}
          <div
            className={[
              "fixed inset-0 bg-black/50 z-20",
              "transition-opacity duration-400 ease-(--ease)",
              menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
            ].join(" ")}
            aria-hidden="true"
            onClick={closeMenu}
          />

          {/* Nav links */}
          <div
            className={[
              "flex items-center gap-[34px]",
              "[@media(max-width:980px)]:fixed [@media(max-width:980px)]:top-0 [@media(max-width:980px)]:right-0 [@media(max-width:980px)]:bottom-0",
              "[@media(max-width:980px)]:w-[min(320px,80vw)] [@media(max-width:980px)]:bg-navy-deep",
              "[@media(max-width:980px)]:flex-col [@media(max-width:980px)]:items-start",
              "[@media(max-width:980px)]:pt-25 [@media(max-width:980px)]:px-10 [@media(max-width:980px)]:pb-10",
              "[@media(max-width:980px)]:gap-0 [@media(max-width:980px)]:z-30 [@media(max-width:980px)]:overflow-y-auto",
              "[@media(max-width:980px)]:transition-transform [@media(max-width:980px)]:duration-500 [@media(max-width:980px)]:ease-(--ease)",
              menuOpen
                ? "[@media(max-width:980px)]:translate-x-0"
                : "[@media(max-width:980px)]:translate-x-full",
            ].join(" ")}
            id="navLinks"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className={[
                  "relative text-[0.88rem] font-medium tracking-[0.02em] pb-0.5",
                  solid ? "text-ink" : "text-white/85 hover:text-white",
                  "after:content-[''] after:absolute after:bottom-[-2px] after:left-0 after:h-px after:w-0 after:bg-gold",
                  "after:transition-[width] after:duration-[350ms] after:ease-(--ease) hover:after:w-full",
                  "[@media(max-width:980px)]:!text-white/90 [@media(max-width:980px)]:text-[1.3rem]",
                  "[@media(max-width:980px)]:font-serif [@media(max-width:980px)]:py-3.5 [@media(max-width:980px)]:w-full",
                  "[@media(max-width:980px)]:border-b [@media(max-width:980px)]:border-white/[0.08]",
                  "[@media(max-width:980px)]:after:hidden",
                ].join(" ")}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-4">
            <span className="[@media(max-width:980px)]:hidden">
              <Button as="a" variant="gold" href="#contact">
                Get in Touch
              </Button>
            </span>
            <button
              className="hidden [@media(max-width:980px)]:flex flex-col justify-between w-7 h-5.5 bg-transparent border-0 cursor-pointer p-0"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span
                className={[
                  "block w-full h-0.5 rounded-px transition-[transform,opacity] duration-300 ease-(--ease) origin-center",
                  solid ? "bg-navy" : "bg-white",
                  menuOpen ? "translate-y-2.5 rotate-45" : "",
                ].join(" ")}
              />
              <span
                className={[
                  "block w-full h-0.5 rounded-px transition-[transform,opacity] duration-300 ease-(--ease) origin-center",
                  solid ? "bg-navy" : "bg-white",
                  menuOpen ? "opacity-0" : "",
                ].join(" ")}
              />
              <span
                className={[
                  "block w-full h-0.5 rounded-px transition-[transform,opacity] duration-300 ease-(--ease) origin-center",
                  solid ? "bg-navy" : "bg-white",
                  menuOpen ? "-translate-y-2.5 -rotate-45" : "",
                ].join(" ")}
              />
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
