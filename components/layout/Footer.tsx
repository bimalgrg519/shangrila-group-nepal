import Brand from "@/components/ui/Brand";
import { footerDivisionLinks, footerQuickLinks } from "@/lib/data/nav";

const socials = [
  { href: "#", label: "Facebook", text: "f" },
  { href: "#", label: "LinkedIn", text: "in" },
  { href: "#", label: "Instagram", text: "◎" },
  { href: "#", label: "YouTube", text: "▶" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white/[0.66] pt-[clamp(64px,8vw,96px)]">
      <div className="w-full max-w-(--container-max) mx-auto px-(--gutter)">
        <div className="grid grid-cols-[1.6fr_1fr_1fr_1fr] gap-10 pb-14 border-b border-white/10 [@media(max-width:860px)]:grid-cols-2 [@media(max-width:520px)]:grid-cols-1">
          {/* Brand column */}
          <div>
            <Brand onDark />
            <p className="mt-5.5 text-[0.92rem] max-w-[330px] leading-[1.7]">
              A diversified Nepali business group operating across hospitality, real estate,
              construction, manpower, financial, and legal services — building businesses and
              shaping Nepal&apos;s future.
            </p>
            <div className="flex gap-2.5 mt-6.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9.5 h-9.5 border border-white/[0.18] rounded-full grid place-items-center text-white/70 text-[0.8rem] font-bold transition-[background,color,border-color] duration-300 ease-(--ease) hover:bg-gold hover:text-navy-deep hover:border-gold"
                >
                  {s.text}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="font-mono text-[0.7rem] tracking-[0.18em] uppercase text-gold-soft font-medium mb-5">
              Quick Links
            </h5>
            <ul className="grid gap-3">
              {footerQuickLinks.map((link) => (
                <li key={link.href + link.label}>
                  <a
                    href={link.href}
                    className="text-[0.92rem] transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Divisions */}
          <div>
            <h5 className="font-mono text-[0.7rem] tracking-[0.18em] uppercase text-gold-soft font-medium mb-5">
              Divisions
            </h5>
            <ul className="grid gap-3">
              {footerDivisionLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[0.92rem] transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="font-mono text-[0.7rem] tracking-[0.18em] uppercase text-gold-soft font-medium mb-5">
              Get in Touch
            </h5>
            <ul className="grid gap-3">
              <li>
                <a
                  href="tel:+9779712090849"
                  className="text-[0.92rem] transition-colors duration-200 hover:text-white"
                >
                  +977 9712090849
                </a>
              </li>
              <li>
                <a
                  href="tel:014500036"
                  className="text-[0.92rem] transition-colors duration-200 hover:text-white"
                >
                  01-4500036
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@shangrilagroup.com.np"
                  className="text-[0.92rem] transition-colors duration-200 hover:text-white"
                >
                  info@shangrilagroup.com.np
                </a>
              </li>
              <li className="text-[0.92rem]">Baluwatar-04, Kathmandu</li>
            </ul>
          </div>
        </div>

        <div className="flex justify-between items-center gap-4.5 flex-wrap py-7 text-[0.82rem] text-white/50">
          <span>© 2026 Shangrila Group Nepal. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="transition-colors duration-200 hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors duration-200 hover:text-white">
              Terms of Use
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
