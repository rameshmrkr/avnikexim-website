import Link from "next/link";
import { ArrowLeft, Plane } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-ink-950 bg-grid-dark pt-24">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 py-20 text-center">
        <Plane className="mx-auto h-12 w-12 text-brand-500" />
        <h1 className="mt-6 font-display text-5xl font-bold text-white">404</h1>
        <p className="mt-3 text-lg text-ink-300">
          This shipment went off-route. The page you&apos;re looking for doesn&apos;t
          exist.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>
      </div>
    </section>
  );
}
