import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import DestinationCard from "@/components/DestinationCard";
import CTABanner from "@/components/CTABanner";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import IncotermsBand from "@/components/IncotermsBand";
import TickerMarquee from "@/components/TickerMarquee";
import { Plane, Ship, Warehouse, CalendarClock } from "lucide-react";
import { DESTINATIONS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Export Destinations",
  description:
    "Avnik Exim ships from India to the USA, Dubai & UAE, the wider Middle East and Europe — air and ocean transit times, key gateways and compliance handled.",
};

export default function DestinationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Where we ship"
        title="India to the world — four active trade lanes"
        description="Daily air consolidations and weekly ocean sailings out of Ahmedabad, Mumbai and Delhi. Pick your market to see gateways, transit times and the compliance we manage."
      />

      {/* Mode cards */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-5 md:grid-cols-3">
          <Reveal>
            <div className="h-full rounded-2xl bg-white border border-ink-100 p-6 shadow-sm">
              <Plane className="h-8 w-8 text-brand-500" />
              <h3 className="mt-4 font-display text-lg font-semibold text-ink-900">
                Air freight
              </h3>
              <p className="mt-2 text-sm text-ink-600 leading-relaxed">
                Same-day to 4-day uplift for perishables, samples and urgent
                orders. Daily consolidations ex-AMD, BOM and DEL.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.07}>
            <div className="h-full rounded-2xl bg-white border border-ink-100 p-6 shadow-sm">
              <Ship className="h-8 w-8 text-brand-500" />
              <h3 className="mt-4 font-display text-lg font-semibold text-ink-900">
                Ocean freight
              </h3>
              <p className="mt-2 text-sm text-ink-600 leading-relaxed">
                FCL and LCL from Nhava Sheva and Mundra to all major base ports,
                with reefer options for cold-chain cargo.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="h-full rounded-2xl bg-white border border-ink-100 p-6 shadow-sm">
              <Warehouse className="h-8 w-8 text-brand-500" />
              <h3 className="mt-4 font-display text-lg font-semibold text-ink-900">
                Door delivery
              </h3>
              <p className="mt-2 text-sm text-ink-600 leading-relaxed">
                Destination customs brokerage and last-mile through vetted local
                partners in all four regions.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Region cards */}
      <section className="pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-2">
          {DESTINATIONS.map((d, i) => (
            <DestinationCard key={d.id} d={d} index={i} />
          ))}
        </div>
      </section>

      {/* Seasonality */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Plan ahead"
            title="Peak seasons we plan around"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { t: "Mango season", d: "March – July", s: "Book Alphonso air space 3+ weeks early — uplift sells out." },
              { t: "Festive Gulf demand", d: "Ramadan – Eid", s: "Food & gifting categories spike; reserve reefer space early." },
              { t: "US holiday retail", d: "Aug – Oct uplift", s: "Apparel & decor for Q4 retail sails by August at the latest." },
              { t: "EU Christmas windows", d: "Sep – Nov", s: "Handicrafts & decor lanes fill fast ahead of winter retail." },
            ].map((s, i) => (
              <Reveal key={s.t} delay={i * 0.06}>
                <div className="h-full rounded-2xl border border-ink-100 bg-white p-6 shadow-sm">
                  <CalendarClock className="h-6 w-6 text-brand-500" />
                  <h3 className="mt-3 font-display text-base font-semibold text-ink-900">
                    {s.t}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-brand-600">
                    {s.d}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{s.s}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <IncotermsBand />
      <TickerMarquee dark slow />
      <CTABanner />
    </>
  );
}
