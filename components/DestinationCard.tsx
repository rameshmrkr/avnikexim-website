import { Plane, Ship, MapPin, ShieldCheck } from "lucide-react";
import type { Destination } from "@/lib/data";
import Reveal from "./Reveal";

export default function DestinationCard({
  d,
  index,
}: {
  d: Destination;
  index: number;
}) {
  return (
    <Reveal delay={index * 0.05}>
      <article
        id={d.id}
        className="flex h-full flex-col overflow-hidden rounded-2xl bg-white border border-ink-100 shadow-sm transition hover:shadow-xl"
      >
        <div className="bg-ink-950 bg-grid-dark px-6 py-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-ink-400">
                {d.region}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold">
                {d.flag} {d.name}
              </h3>
            </div>
            <span className="rounded-full bg-brand-500/15 px-3 py-1 text-xs font-semibold text-brand-400">
              Active lane
            </span>
          </div>
          <p className="mt-3 text-sm text-ink-300">{d.tagline}</p>
        </div>

        <div className="flex flex-1 flex-col gap-5 p-6">
          {/* Transit times */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-brand-50 p-3.5">
              <div className="flex items-center gap-2 text-brand-600">
                <Plane className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Air freight
                </span>
              </div>
              <p className="mt-1.5 font-display text-lg font-bold text-ink-900">
                {d.airTime}
              </p>
            </div>
            <div className="rounded-xl bg-ink-50 p-3.5">
              <div className="flex items-center gap-2 text-ink-600">
                <Ship className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Sea freight
                </span>
              </div>
              <p className="mt-1.5 font-display text-lg font-bold text-ink-900">
                {d.seaTime}
              </p>
            </div>
          </div>

          {/* Ports */}
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink-500">
              <MapPin className="h-3.5 w-3.5" /> Key gateways
            </p>
            <ul className="mt-2.5 flex flex-wrap gap-1.5">
              {d.ports.map((p) => (
                <li
                  key={p}
                  className="rounded-full bg-ink-50 px-2.5 py-1 text-xs text-ink-700"
                >
                  {p}
                </li>
              ))}
            </ul>
          </div>

          {/* Compliance */}
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink-500">
              <ShieldCheck className="h-3.5 w-3.5" /> Compliance we handle
            </p>
            <ul className="mt-2.5 space-y-1.5">
              {d.compliance.map((c) => (
                <li key={c} className="flex items-start gap-2 text-xs text-ink-700">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-500" />
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-auto border-t border-dashed border-ink-200 pt-4 text-xs leading-relaxed text-ink-500">
            {d.notes}
          </p>
        </div>
      </article>
    </Reveal>
  );
}
