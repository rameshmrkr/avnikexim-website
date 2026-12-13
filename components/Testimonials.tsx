import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Testimonials() {
  return (
    <section className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Client voices"
          title="Trusted by importers on four continents"
          description="From fresh produce buyers in Dubai to fabric importers in Hamburg — here's what our partners say."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.06}>
              <figure className="flex h-full flex-col rounded-2xl bg-white p-6 sm:p-7 border border-ink-100 shadow-sm">
                <Quote className="h-7 w-7 text-brand-500" />
                <blockquote className="mt-4 flex-1 text-sm sm:text-base leading-relaxed text-ink-700">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5 border-t border-ink-100 pt-4">
                  <p className="font-display text-sm font-semibold text-ink-900">
                    {t.name}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-500">
                    {t.role} · {t.country}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
