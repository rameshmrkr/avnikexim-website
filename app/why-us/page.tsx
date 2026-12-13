import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import Testimonials from "@/components/Testimonials";
import CTABanner from "@/components/CTABanner";
import DocsChecklist from "@/components/DocsChecklist";
import { BadgeCheck } from "lucide-react";
import { PROCESS_STEPS, CERTIFICATIONS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Why Choose Us",
  description:
    "Audited sourcing, photo-documented QC, complete export documentation and tracked delivery — the Avnik Exim process, certifications and differentiators.",
};

export default function WhyUsPage() {
  return (
    <>
      <PageHero
        eyebrow="Why Avnik Exim"
        title="An export process built to remove your risk"
        description="Most export failures happen in documentation and QC — so that's exactly where we over-invest. Here's the process behind every shipment."
      />

      {/* Process timeline */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our process"
            title="Five checkpoints from source to signature"
          />
          <ol className="mt-14 relative space-y-10 before:absolute before:left-6 sm:before:left-1/2 before:top-2 before:bottom-2 before:w-px before:bg-ink-200">
            {PROCESS_STEPS.map((s, i) => {
              const Icon = s.icon;
              const left = i % 2 === 0;
              return (
                <li key={s.step} className="relative">
                  <Reveal
                    className={`sm:grid sm:grid-cols-2 sm:gap-12 items-start`}
                  >
                    <div
                      className={`relative pl-16 sm:pl-0 ${
                        left ? "sm:text-right sm:pr-12" : "sm:col-start-2 sm:pl-12"
                      }`}
                    >
                      {/* Node */}
                      <span
                        className={`absolute left-6 sm:left-1/2 top-1 -translate-x-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-brand-500 text-white shadow-lg shadow-brand-500/30 ring-4 ring-cream ${
                          left ? "" : "sm:-translate-x-1/2"
                        }`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <div className="rounded-2xl bg-white border border-ink-100 p-6 shadow-sm">
                        <p className="font-display text-xs font-bold tracking-widest text-brand-500">
                          STEP {s.step}
                        </p>
                        <h3 className="mt-1.5 font-display text-lg font-semibold text-ink-900">
                          {s.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink-600">
                          {s.text}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Certifications */}
      <section className="bg-ink-950 bg-grid-dark py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            dark
            eyebrow="Credentials"
            title="Registered, certified, accountable"
            description="The registrations behind our export paperwork — verify any of them on request."
          />
          <div className="mt-12 grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {CERTIFICATIONS.map((c, i) => (
              <Reveal key={c.abbr} delay={i * 0.05}>
                <div className="h-full rounded-2xl border border-ink-700 bg-ink-900/60 p-5 text-center backdrop-blur transition hover:border-brand-500/50">
                  <BadgeCheck className="mx-auto h-6 w-6 text-brand-400" />
                  <p className="mt-3 font-display text-sm font-bold text-white">
                    {c.abbr}
                  </p>
                  <p className="mt-1 text-xs text-ink-300">{c.name}</p>
                  <p className="mt-1.5 text-[10px] text-ink-500">{c.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The Avnik difference"
            title="What buyers tell us sets us apart"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                n: "01",
                t: "Small-order friendly",
                d: "300 kg air shipments get the same QC and documentation rigour as full containers — no minimum-attitude policy.",
              },
              {
                n: "02",
                t: "One accountable contact",
                d: "A single export manager owns your order from quote to delivery — no handoffs between sourcing, docs and freight teams.",
              },
              {
                n: "03",
                t: "Proactive communication",
                d: "Photo updates at QC, scan-based tracking in transit, and same-day answers — across IST, Gulf, US and EU time zones.",
              },
            ].map((d, i) => (
              <Reveal key={d.n} delay={i * 0.07}>
                <div className="h-full rounded-2xl bg-white border border-ink-100 p-7 shadow-sm">
                  <span className="font-display text-4xl font-bold text-brand-200">
                    {d.n}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-ink-900">
                    {d.t}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-600">
                    {d.d}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <DocsChecklist />

      <Testimonials />
      <CTABanner />
    </>
  );
}
