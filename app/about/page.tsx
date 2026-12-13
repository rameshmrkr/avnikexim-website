import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Target, Eye, ArrowRight, MapPin, Users } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Stats from "@/components/Stats";
import CTABanner from "@/components/CTABanner";
import TickerMarquee from "@/components/TickerMarquee";
import { VALUES, MILESTONES, SOURCING_HUBS, TEAM } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Avnik Exim International — an Ahmedabad-based export house shipping premium Indian goods to the USA, UAE, Middle East and Europe.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Service Beyond Standards isn't a slogan — it's how we ship"
        description="A family-run export house from Gujarat, built on the belief that Indian products deserve world-class logistics and honest communication."
      />

      {/* Story */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-brand-100 to-transparent" />
              <div className="relative rounded-[2rem] bg-white p-8 sm:p-10 border border-ink-100 shadow-lg">
                <Image
                  src="/images/logo.png"
                  alt="Avnik Exim International logo"
                  width={480}
                  height={480}
                  className="mx-auto w-64 sm:w-80 h-auto"
                />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-brand-600">
              Our story
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink-900">
              From Gujarat&apos;s trading lanes to global gateways
            </h2>
            <div className="mt-5 space-y-4 text-ink-600 leading-relaxed">
              <p>
                Avnik Exim International began with a simple observation:
                importers abroad wanted Indian products, but small suppliers
                couldn&apos;t navigate export compliance — and large exporters
                wouldn&apos;t take small orders.
              </p>
              <p>
                We built a company in the middle: flexible enough for a 300 kg
                air shipment of Alphonso mangoes to Dubai, disciplined enough
                for a full container of auto parts to Hamburg. Today our network
                spans audited farms, textile mills, artisan clusters and
                engineering workshops across India.
              </p>
              <p>
                Every order — regardless of size — gets the same treatment:
                documented QC, complete paperwork, and tracking until your
                signature on delivery.
              </p>
            </div>
            <Link
              href="/products"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-brand-600"
            >
              Browse what we export
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white border-y border-ink-100 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl bg-ink-950 bg-grid-dark p-8 text-white">
              <Target className="h-8 w-8 text-brand-400" />
              <h3 className="mt-4 font-display text-2xl font-bold">Our Mission</h3>
              <p className="mt-3 text-ink-300 leading-relaxed">
                To make Indian sourcing effortless for global buyers — combining
                competitive pricing with the documentation discipline and
                on-time reliability that international trade demands.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="h-full rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 p-8 text-white">
              <Eye className="h-8 w-8 text-white/90" />
              <h3 className="mt-4 font-display text-2xl font-bold">Our Vision</h3>
              <p className="mt-3 text-brand-50 leading-relaxed">
                To be the most trusted single-window export partner from India —
                the first name importers think of across the USA, the Gulf and
                Europe.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What drives us"
            title="Four values behind every shipment"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} delay={i * 0.06}>
                  <div className="h-full rounded-2xl bg-white border border-ink-100 p-6 shadow-sm">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                      <Icon className="h-5 w-5" strokeWidth={1.8} />
                    </div>
                    <h3 className="mt-4 font-display text-base font-semibold text-ink-900">
                      {v.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-600">
                      {v.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Journey timeline */}
      <section className="bg-ink-950 bg-dots-dark py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            dark
            eyebrow="Our journey"
            title="A decade of shipping, milestone by milestone"
          />
          <ol className="mt-14 space-y-0">
            {MILESTONES.map((m, i) => (
              <li key={m.year} className="relative flex gap-6 sm:gap-10 pb-10 last:pb-0">
                {/* rail */}
                <div className="relative flex flex-col items-center">
                  <span className="z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-500 font-display text-xs font-bold text-white shadow-lg shadow-brand-500/30 ring-4 ring-ink-950">
                    {m.year.slice(2)}
                  </span>
                  {i < MILESTONES.length - 1 && (
                    <span className="absolute top-12 bottom-0 w-px bg-ink-700" />
                  )}
                </div>
                <Reveal className="flex-1 pb-2">
                  <p className="font-display text-sm font-bold text-brand-400">
                    {m.year}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-white">
                    {m.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-300">
                    {m.text}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Sourcing network */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Sourcing network"
            title="Boots on the ground across India's supply clusters"
            description="We don't buy from a catalogue — we buy from regions that specialise in what you need."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SOURCING_HUBS.map((h, i) => (
              <Reveal key={h.city} delay={i * 0.05}>
                <div className="flex h-full items-start gap-4 rounded-2xl border border-ink-100 bg-white p-5 shadow-sm transition hover:border-brand-300 hover:shadow-md">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-ink-900">
                      {h.city}
                    </h3>
                    <p className="mt-1 text-sm text-ink-600">{h.focus}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white border-y border-ink-100 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The team"
            title="The people behind your shipments"
            description="Small team, senior hands — every enquiry reaches a decision-maker."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.06}>
                <div className="h-full rounded-2xl border border-ink-100 bg-cream p-6 text-center">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 font-display text-lg font-bold text-white">
                    {t.name.split(" ").map((w) => w[0]).join("")}
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold text-ink-900">
                    {t.name}
                  </h3>
                  <p className="mt-0.5 flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-600">
                    <Users className="h-3 w-3" /> {t.role}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-ink-600">
                    {t.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section className="bg-brand-500">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <Stats />
        </div>
      </section>
      <TickerMarquee />

      {/* Why India */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-brand-600">
              Why source from India
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-ink-900">
              Scale, variety and value few origins can match
            </h2>
            <p className="mt-5 text-ink-600 leading-relaxed">
              India is the world&apos;s largest producer of spices, a top-three
              textile manufacturer, and home to unmatched artisan and
              engineering clusters. Sourcing here means competitive landed costs,
              diverse SKUs on a single invoice, and harvest cycles that cover
              nearly every season. We put that advantage within your reach —
              without you needing a local office.
            </p>
          </Reveal>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
