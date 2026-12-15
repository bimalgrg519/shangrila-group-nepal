import Image from "next/image";
import Link from "next/link";

import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-brand text-white">
      <div className="gold-divider" />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-6 sm:py-14 md:grid-cols-3 md:gap-10">
        <div className="flex flex-col items-start gap-4 sm:flex-row">
          <Image
            src="/brand/logo-group.png"
            alt=""
            width={96}
            height={96}
            className="size-16 shrink-0 rounded-full border border-gold/30 object-cover sm:size-20 md:size-24"
          />
          <div className="min-w-0 pt-0 sm:pt-1">
            <p className="font-display text-sm font-bold tracking-wide uppercase sm:text-base md:text-lg">
              {site.name}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-white/75 sm:mt-3 sm:text-base md:text-lg">
              {site.positioning}
            </p>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold tracking-wide text-gold uppercase">Explore</p>
          <ul className="mt-5 space-y-2.5 text-base text-white/80">
            <li>
              <Link href="/about" className="hover:text-gold">
                About
              </Link>
            </li>
            <li>
              <Link href="/businesses" className="hover:text-gold">
                Businesses
              </Link>
            </li>
            <li>
              <Link href="/projects" className="hover:text-gold">
                Projects
              </Link>
            </li>
            <li>
              <Link href="/projects/shangrila-apartments" className="hover:text-gold">
                Shangrila Apartments
              </Link>
            </li>
            <li>
              <Link href="/law-firm" className="hover:text-gold">
                Law firm
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-gold">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold tracking-wide text-gold uppercase">Office</p>
          <address className="mt-5 space-y-2.5 text-base text-white/80 not-italic">
            <p>{site.address}</p>
            {site.phones.map((phone) => (
              <p key={phone.href}>
                <a href={phone.href} className="hover:text-gold">
                  {phone.label}
                </a>
              </p>
            ))}
            <p>
              <a href={`mailto:${site.email}`} className="break-all hover:text-gold">
                {site.email}
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-gold">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-gold">
              Terms
            </Link>
            <a
              href={site.hotelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold"
            >
              Shangrila Hotel
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
