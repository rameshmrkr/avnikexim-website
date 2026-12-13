import { ArrowRightLeft } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { INCOTERMS } from "@/lib/data";

export default function IncotermsBand() {
  return (
    <section className="py-16 sm:py-24 bg-white border-y border-ink-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Flexible terms"
          title="Pick the Incoterm that fits your business"
          description="From ex-works to delivered-duty-paid — we quote transparently on whichever basis you prefer."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INCOTERMS.map((t, i) => (
            <Reveal key={t.code} delay={i * 0.06}>
              <div className="relative h-full overflow-hidden rounded-2xl border border-ink-100 bg-cream p-6 transition hover:shadow-lg">
                <span className="absolute -right-3 -top-5 font-display text-7xl font-bold text-ink-100 select-none">
                  {t.code}
                </span>
                <div className="relative">
                  <span className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-3 py-1 font-display text-xs font-bold text-white">
                    <ArrowRightLeft className="h-3 w-3" />
                    {t.code}
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold text-ink-900">
                    {t.name}
                  </h3>
                  <p className="mt-2 text-sm text-ink-600">{t.who}</p>
                  <p className="mt-3 border-t border-dashed border-ink-200 pt-3 text-xs text-ink-500">
                    <span className="font-semibold text-ink-700">Best for:</span>{" "}
                    {t.best}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
