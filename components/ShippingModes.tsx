import { Plane, Ship, Package } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const MODES = [
  {
    icon: Plane,
    name: "Air Freight",
    tagline: "Speed for perishables & urgent orders",
    time: "Same-day – 4 days",
    best: ["Fresh produce & flowers", "Samples & trial orders", "High-value, low-volume cargo", "Stock-out emergencies"],
    note: "Daily consolidations ex-AMD, BOM & DEL",
    accent: "bg-brand-500",
    featured: true,
  },
  {
    icon: Ship,
    name: "Ocean FCL / LCL",
    tagline: "Economy at container scale",
    time: "3 – 28 days by lane",
    best: ["Full-container programs", "Mixed-SKU LCL consolidations", "Reefer cold-chain cargo", "Non-urgent bulk goods"],
    note: "Weekly sailings ex-Nhava Sheva & Mundra",
    accent: "bg-ink-700",
    featured: false,
  },
  {
    icon: Package,
    name: "Express & Samples",
    tagline: "Door-to-door courier for small lots",
    time: "3 – 7 days worldwide",
    best: ["Product samples", "Documents & prototypes", "E-commerce parcels", "Pre-production approvals"],
    note: "DHL / FedEx / Aramex partner rates",
    accent: "bg-ink-500",
    featured: false,
  },
];

export default function ShippingModes() {
  return (
    <section className="py-16 sm:py-24 bg-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Freight options"
          title="Three ways to move your cargo"
          description="Match speed and budget to each order — mix modes across SKUs in a single buying plan."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {MODES.map((m, i) => {
            const Icon = m.icon;
            return (
              <Reveal key={m.name} delay={i * 0.07}>
                <div
                  className={`relative flex h-full flex-col rounded-2xl border p-7 shadow-sm transition hover:shadow-xl ${
                    m.featured
                      ? "border-brand-300 bg-white ring-1 ring-brand-200"
                      : "border-ink-100 bg-white"
                  }`}
                >
                  {m.featured && (
                    <span className="absolute -top-3 left-6 rounded-full bg-brand-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                      Most popular
                    </span>
                  )}
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${m.accent} text-white`}>
                    <Icon className="h-6 w-6" strokeWidth={1.8} />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-ink-900">
                    {m.name}
                  </h3>
                  <p className="mt-1 text-sm text-ink-500">{m.tagline}</p>
                  <p className="mt-3 font-display text-lg font-bold text-brand-600">
                    {m.time}
                  </p>
                  <ul className="mt-4 flex-1 space-y-2">
                    {m.best.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-ink-700">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 border-t border-dashed border-ink-200 pt-4 text-xs text-ink-500">
                    {m.note}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
