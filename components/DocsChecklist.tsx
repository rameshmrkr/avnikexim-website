import { FileText, CheckCircle2 } from "lucide-react";
import Reveal from "./Reveal";
import { EXPORT_DOCS } from "@/lib/data";

export default function DocsChecklist() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-brand-600">
            Paperwork, handled
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink-900">
            Every export document, prepared in-house
          </h2>
          <p className="mt-4 text-ink-600 leading-relaxed">
            Customs holds and port delays almost always trace back to paperwork.
            Our documentation desk prepares and verifies the full set before
            your cargo moves — so it clears first time.
          </p>
          <div className="mt-6 rounded-2xl bg-ink-950 bg-grid-dark p-6 text-ink-200">
            <p className="flex items-center gap-2 font-display text-sm font-semibold text-white">
              <FileText className="h-4 w-4 text-brand-400" />
              Standard document set — included free
            </p>
            <p className="mt-2 text-xs leading-relaxed text-ink-400">
              Destination-specific filings (FDA prior notice, SABER, ESMA,
              EUR.1) are prepared by us and billed at cost where authorities
              charge fees.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-3 sm:grid-cols-2">
          {EXPORT_DOCS.map((d, i) => (
            <Reveal key={d.name} delay={i * 0.04}>
              <div className="flex h-full items-start gap-3 rounded-xl border border-ink-100 bg-white p-4 shadow-sm">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
                <div>
                  <p className="text-sm font-semibold text-ink-900">{d.name}</p>
                  <p className="mt-0.5 text-xs text-ink-500">{d.note}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
