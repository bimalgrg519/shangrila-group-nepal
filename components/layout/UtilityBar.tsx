"use client";

import { useEffect, useState } from "react";

export default function UtilityBar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onScroll = () => setHidden(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={[
        "[@media(max-width:860px)]:hidden bg-navy-deep text-white/65 text-[0.78rem] font-mono tracking-[0.04em]",
        "fixed top-0 left-0 right-0 z-50 border-b border-white/70 backdrop-blur-sm",
        "transition-transform duration-400 ease-(--ease)",
        hidden ? "-translate-y-full" : "translate-y-0",
      ].join(" ")}
    >
      <div className="w-full max-w-(--container-max) mx-auto px-(--gutter) flex justify-between items-center min-h-[42px] gap-4.5">
        <div className="flex gap-6.5">
          <span className="inline-flex items-center gap-[0.5em]">◷ Sun–Fri, 9:00–17:00</span>
          <span className="inline-flex items-center gap-[0.5em]">
            ⌖ Baluwatar-04, Kathmandu, Nepal
          </span>
        </div>
        <div className="flex gap-4.5 items-center">
          <a
            href="tel:+9779712090849"
            className="transition-colors duration-200 hover:text-gold-soft"
          >
            +977 9712090849
          </a>
          <span className="w-1 h-1 rounded-full bg-gold shrink-0" />
          <a href="tel:014500036" className="transition-colors duration-200 hover:text-gold-soft">
            01-4500036
          </a>
          <span className="w-1 h-1 rounded-full bg-gold shrink-0" />
          <a
            href="mailto:info@shangrilagroup.com.np"
            className="transition-colors duration-200 hover:text-gold-soft"
          >
            info@shangrilagroup.com.np
          </a>
        </div>
      </div>
    </div>
  );
}
