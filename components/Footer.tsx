import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import CopyrightYear from "./CopyrightYear";
import { COMPANY, NAV_LINKS, CATEGORIES, DESTINATIONS, SOCIALS } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-ink-950 text-ink-200 bg-grid-dark">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="inline-block rounded-lg bg-white p-2">
              <Image
                src="/images/logo.png"
                alt="Avnik Exim International"
                width={170}
                height={170}
                className="h-16 w-auto"
              />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink-300">
              Indian exporter of agro produce, spices, textiles, handicrafts and
              industrial goods — shipped by air and sea to the USA, Dubai, the
              Middle East and Europe.
            </p>
            <p className="mt-3 text-xs font-semibold tracking-[0.2em] uppercase text-brand-400">
              {COMPANY.tagline}
            </p>
            <ul className="mt-5 flex flex-wrap items-center gap-2.5">
              {SOCIALS.map((s) => {
                const Icon = s.icon;
                return (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${COMPANY.short} on ${s.name}`}
                      title={s.name}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-700 text-ink-300 transition hover:border-brand-500 hover:bg-brand-500/15 hover:text-brand-400"
                    >
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.8} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-brand-400 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products & markets */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              We Export
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CATEGORIES.slice(0, 6).map((c) => (
                <li key={c.id}>
                  <Link href={`/products#${c.id}`} className="hover:text-brand-400 transition-colors">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="mt-6 font-display text-sm font-semibold uppercase tracking-wider text-white">
              Markets
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2 text-xs">
              {DESTINATIONS.map((d) => (
                <li
                  key={d.id}
                  className="rounded-full border border-ink-700 px-3 py-1 text-ink-300"
                >
                  {d.flag} {d.name}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <span>{COMPANY.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-brand-400" />
                <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="hover:text-brand-400">
                  {COMPANY.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-brand-400" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-brand-400">
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-brand-400" />
                <span>{COMPANY.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-ink-800 pt-6 text-xs text-ink-400">
          <p>
            © <Suspense fallback={null}><CopyrightYear /></Suspense> {COMPANY.name}. All rights reserved.
          </p>
          <p>Exports from India to USA · UAE · Middle East · Europe</p>
        </div>
      </div>
    </footer>
  );
}
