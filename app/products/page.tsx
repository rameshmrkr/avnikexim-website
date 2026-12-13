import type { Metadata } from "next";
import { Tags, FlaskConical, Boxes } from "lucide-react";
import PageHero from "@/components/PageHero";
import ProductCatalog from "@/components/ProductCatalog";
import CTABanner from "@/components/CTABanner";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import DocsChecklist from "@/components/DocsChecklist";
import TickerMarquee from "@/components/TickerMarquee";
import { CATEGORIES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Export Products",
  description:
    "Spices, agro & food grains, fresh produce, textiles, handicrafts and industrial goods — export catalogue of Avnik Exim International with HS codes, MOQs and packing options.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Export catalogue"
        title="Products we ship worldwide"
        description="A curated multi-category range — each line with export-grade packing, HS classification and clear MOQs. Custom sourcing available on request."
      />

      {/* Category anchors */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink-900">
              Browse by category
            </h2>
            <p className="mt-3 text-ink-600">
              Filter the catalogue — or scroll straight to a category below.
            </p>
          </Reveal>
          <div className="mt-10">
            <ProductCatalog />
          </div>
        </div>
      </section>

      {/* Category detail strips */}
      <section className="bg-white border-t border-ink-100 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink-900">
              Category capabilities
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((c, i) => {
              const Icon = c.icon;
              return (
                <Reveal key={c.id} delay={i * 0.05}>
                  <div
                    id={c.id}
                    className="scroll-mt-28 h-full rounded-2xl border border-ink-100 bg-cream p-6"
                  >
                    <div
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${c.gradient} text-white`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.8} />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-ink-900">
                      {c.name}
                    </h3>
                    <p className="mt-2 text-sm text-ink-600">{c.blurb}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Private label / packaging */}
      <section className="bg-ink-950 bg-grid-dark py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            dark
            eyebrow="Your brand, our product"
            title="Private label & custom packaging programs"
            description="Sell under your own name — we handle everything from artwork proofing to barcode compliance."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Tags,
                t: "Retail-ready packs",
                d: "Buyer-brand pouches, jars, cartons and labels — printed in India at a fraction of destination costs. FSSAI/FDA/EU label formats supported.",
              },
              {
                icon: FlaskConical,
                t: "Sampling first",
                d: "Lab-tested samples ship by express courier within days, so you approve quality and packaging before committing to volume.",
              },
              {
                icon: Boxes,
                t: "Mixed-SKU containers",
                d: "Consolidate multiple categories in one FCL — spices with textiles, handicrafts with hardware — one invoice, one shipment.",
              },
            ].map((c, i) => {
              const Icon = c.icon;
              return (
                <Reveal key={c.t} delay={i * 0.07}>
                  <div className="h-full rounded-2xl border border-ink-700 bg-ink-900/60 p-7 backdrop-blur">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/15 text-brand-400">
                      <Icon className="h-6 w-6" strokeWidth={1.8} />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-semibold text-white">
                      {c.t}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-300">
                      {c.d}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <DocsChecklist />
      <TickerMarquee slow />
      <CTABanner />
    </>
  );
}
