import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import Reveal from "./Reveal";
import { COMPANY } from "@/lib/data";

export default function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-ink-950 bg-grid-dark">
      <div
        aria-hidden
        className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand-600/15 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Ready to import from India?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-ink-300">
            Tell us what you need — product, quantity and destination. We reply
            with pricing, lead time and shipping options within one business day.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-600"
            >
              Request a Quote
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a
              href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
                "Hi Avnik Exim, I'd like a quote for an export order."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-ink-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-brand-400 hover:text-brand-300"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
