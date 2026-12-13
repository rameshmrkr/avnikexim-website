import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Globe2, Plane, Ship, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import CTABanner from "@/components/CTABanner";
import TickerMarquee from "@/components/TickerMarquee";
import RouteLanes from "@/components/RouteLanes";
import ShippingModes from "@/components/ShippingModes";
import IncotermsBand from "@/components/IncotermsBand";
import FAQ from "@/components/FAQ";
import { CATEGORIES, PROCESS_STEPS } from "@/lib/data";

export default function Home() {
  return (
    <>
      {/* ============================= HERO ============================= */}
      <section className="relative overflow-hidden bg-ink-950 bg-grid-dark">
        {/* Ambient glows */}
        <div
          aria-hidden
          className="absolute -top-40 -left-40 h-[30rem] w-[30rem] rounded-full bg-brand-600/20 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute top-1/3 -right-40 h-[26rem] w-[26rem] rounded-full bg-brand-500/10 blur-3xl"
        />

        {/* Flight path SVG */}
        <svg
          aria-hidden
          viewBox="0 0 1200 600"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-50 480 C 250 420, 500 200, 750 240 S 1150 140, 1300 80"
            fill="none"
            stroke="#f26722"
            strokeWidth="2"
            strokeDasharray="10 14"
            className="animate-dash"
          />
          <circle cx="-50" cy="480" r="5" fill="#f26722" />
          <circle cx="1300" cy="80" r="5" fill="#f26722" />
        </svg>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 pb-14 sm:pt-36 sm:pb-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <Reveal mount>
                <p className="inline-flex items-center gap-2 rounded-full border border-brand-500/40 bg-brand-500/10 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] uppercase text-brand-300">
                  <Plane className="h-3.5 w-3.5" />
                  Flying exports from India
                </p>
              </Reveal>
              <Reveal mount delay={0.08}>
                <h1 className="mt-6 font-display text-4xl sm:text-6xl font-bold leading-[1.05] tracking-tight text-white">
                  India&apos;s finest,
                  <br />
                  delivered{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-600">
                    worldwide.
                  </span>
                </h1>
              </Reveal>
              <Reveal mount delay={0.16}>
                <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-ink-300">
                  {`Avnik Exim International`} ships premium agro produce, spices,
                  textiles, handicrafts and industrial goods by air and sea — to
                  the USA, Dubai, the Middle East and all of Europe.
                </p>
              </Reveal>
              <Reveal mount delay={0.24}>
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/products"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-brand-500/30 transition hover:bg-brand-600"
                  >
                    Explore Products
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/destinations"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-brand-400 hover:text-brand-300"
                  >
                    <Globe2 className="h-4 w-4" />
                    Where We Ship
                  </Link>
                </div>
              </Reveal>

              {/* Lane chips */}
              <Reveal mount delay={0.3}>
                <div className="mt-8 flex flex-wrap gap-2">
                  {["AMD → DXB", "BOM → JFK", "DEL → RTM", "BOM → JED"].map((r) => (
                    <span
                      key={r}
                      className="rounded-full border border-ink-700 bg-ink-900/60 px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-ink-300"
                    >
                      {r}
                    </span>
                  ))}
                </div>
              </Reveal>

              {/* Mini trust row */}
              <Reveal mount delay={0.36}>
                <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-ink-400">
                  <span className="flex items-center gap-2">
                    <Plane className="h-4 w-4 text-brand-400" /> Daily air consolidations
                  </span>
                  <span className="flex items-center gap-2">
                    <Ship className="h-4 w-4 text-brand-400" /> FCL & LCL ocean freight
                  </span>
                  <span className="flex items-center gap-2">
                    <Globe2 className="h-4 w-4 text-brand-400" /> 25+ countries served
                  </span>
                </div>
              </Reveal>
            </div>

            {/* Logo card */}
            <Reveal mount delay={0.2}>
              <div className="relative mx-auto max-w-[15rem] sm:max-w-xs lg:max-w-sm">
                <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-brand-500/30 to-transparent blur-2xl" />
                <div className="relative rounded-[2rem] border border-ink-700 bg-ink-900/60 p-5 sm:p-8 backdrop-blur">
                  <div className="rounded-2xl bg-white p-4 sm:p-6 animate-float">
                    <Image
                      src="/images/logo.png"
                      alt="Avnik Exim International"
                      width={480}
                      height={480}
                      className="w-full h-auto"
                      priority
                    />
                  </div>
                  <div className="mt-4 sm:mt-6 flex items-center justify-between text-xs text-ink-300">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                      Bookings open
                    </span>
                    <span className="font-mono tracking-wider">AMD → DXB · JFK · RTM</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================= MARQUEE ============================= */}
      <TickerMarquee />

      {/* ============================= STATS ============================= */}
      <section className="bg-brand-500">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <Stats />
        </div>
      </section>

      {/* ============================= CATEGORIES ============================= */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What we export"
            title="Six product lines, one standard of quality"
            description="Every category ships with export-grade packaging, documented QC and full compliance paperwork."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((c, i) => {
              const Icon = c.icon;
              return (
                <Reveal key={c.id} delay={i * 0.05}>
                  <Link
                    href={`/products#${c.id}`}
                    className="group flex h-full flex-col rounded-2xl bg-white border border-ink-100 p-6 shadow-sm transition hover:shadow-xl hover:-translate-y-1"
                  >
                    <div
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${c.gradient} text-white`}
                    >
                      <Icon className="h-6 w-6" strokeWidth={1.8} />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-ink-900 group-hover:text-brand-600 transition-colors">
                      {c.name}
                    </h3>
                    <p className="mt-1.5 flex-1 text-sm text-ink-600">{c.blurb}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600">
                      View range
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================= ROUTE MAP ============================= */}
      <RouteLanes />

      {/* ============================= SHIPPING MODES ============================= */}
      <ShippingModes />

      {/* ============================= PROCESS TEASER ============================= */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How it works"
            title="From Indian source to your door in five steps"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3 lg:grid-cols-5">
            {PROCESS_STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.step} delay={i * 0.07}>
                  <div className="relative h-full rounded-2xl bg-white border border-ink-100 p-5 shadow-sm">
                    <span className="font-display text-3xl font-bold text-brand-200">
                      {s.step}
                    </span>
                    <Icon className="mt-3 h-6 w-6 text-brand-600" strokeWidth={1.8} />
                    <h3 className="mt-3 font-display text-sm font-semibold text-ink-900">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-600 line-clamp-3">
                      {s.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <Reveal className="mt-10 text-center">
            <Link
              href="/why-us"
              className="group inline-flex items-center gap-2 rounded-full border border-ink-300 px-7 py-3 text-sm font-semibold text-ink-800 transition hover:border-brand-500 hover:text-brand-600"
            >
              See our full process
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ============================= INCOTERMS ============================= */}
      <IncotermsBand />

      <Testimonials />

      {/* ============================= FAQ PREVIEW ============================= */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Common questions"
            title="Before you ask — answered"
          />
          <div className="mt-12">
            <FAQ limit={5} />
          </div>
          <Reveal className="mt-8 text-center">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-600"
            >
              Have another question? Talk to us
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
