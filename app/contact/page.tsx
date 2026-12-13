import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import EnquiryForm from "@/components/EnquiryForm";
import FAQ from "@/components/FAQ";
import { COMPANY } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact & Enquiry",
  description:
    "Request an export quote from Avnik Exim International — tell us your product, quantity and destination and we'll respond within one business day.",
};

const CARDS = [
  {
    icon: MapPin,
    label: "Office",
    value: COMPANY.address,
    href: undefined as string | undefined,
  },
  {
    icon: Phone,
    label: "Phone",
    value: COMPANY.phone,
    href: `tel:${COMPANY.phone.replace(/\s/g, "")}`,
  },
  {
    icon: Mail,
    label: "Email",
    value: COMPANY.email,
    href: `mailto:${COMPANY.email}`,
  },
  {
    icon: Clock,
    label: "Hours",
    value: COMPANY.hours,
    href: undefined,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let's talk about your next import"
        description="Share your product, quantity and destination — we'll come back with pricing, lead time and the best routing within one business day."
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          {/* Contact info */}
          <Reveal>
            <div>
              <h2 className="font-display text-2xl font-bold text-ink-900">
                Reach us directly
              </h2>
              <p className="mt-2 text-sm text-ink-600">
                Prefer email or WhatsApp over the form? Both work.
              </p>

              <ul className="mt-8 space-y-4">
                {CARDS.map((c) => {
                  const Icon = c.icon;
                  const inner = (
                    <>
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                          {c.label}
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-ink-900">
                          {c.value}
                        </p>
                      </div>
                    </>
                  );
                  return (
                    <li key={c.label}>
                      {c.href ? (
                        <a
                          href={c.href}
                          className="flex items-center gap-4 rounded-2xl border border-ink-100 bg-white p-4 shadow-sm transition hover:border-brand-300 hover:shadow-md"
                        >
                          {inner}
                        </a>
                      ) : (
                        <div className="flex items-center gap-4 rounded-2xl border border-ink-100 bg-white p-4 shadow-sm">
                          {inner}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>

              <a
                href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
                  "Hi Avnik Exim, I'd like a quote for an export order."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-green-600/25 transition hover:bg-[#1fb857]"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1}>
            <EnquiryForm />
          </Reveal>
        </div>
      </section>

      {/* Full FAQ */}
      <section className="bg-white border-t border-ink-100 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="FAQ"
            title="Everything importers usually ask"
            description="MOQs, payments, samples, documents, timelines — the full picture before you even write to us."
          />
          <div className="mt-12">
            <FAQ />
          </div>
        </div>
      </section>
    </>
  );
}
