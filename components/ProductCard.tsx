import type { Product } from "@/lib/data";
import { CATEGORIES } from "@/lib/data";

export default function ProductCard({ product }: { product: Product }) {
  const cat = CATEGORIES.find((c) => c.id === product.category);
  const Icon = cat?.icon;
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl bg-white border border-ink-100 shadow-sm transition hover:shadow-xl hover:-translate-y-1">
      {/* Image area — gradient placeholder; drop real photos in public/images/products/<category>.jpg */}
      <div
        className={`relative h-40 bg-gradient-to-br ${cat?.gradient ?? "from-ink-500 to-ink-800"}`}
      >
        <div className="absolute inset-0 bg-grid-dark opacity-60" />
        <span className="absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-4xl backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
          {product.emoji}
        </span>
        {Icon && (
          <Icon
            className="absolute bottom-3 right-3 h-5 w-5 text-white/60"
            strokeWidth={1.5}
          />
        )}
        <span className="absolute top-3 left-3 rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur">
          {cat?.name}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-base font-semibold text-ink-900 leading-snug">
          {product.name}
        </h3>
        <dl className="mt-3 space-y-1.5 text-xs text-ink-600">
          <div className="flex justify-between gap-3">
            <dt className="font-medium text-ink-500">HS Code</dt>
            <dd className="font-mono text-ink-800">{product.hs}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="font-medium text-ink-500">MOQ</dt>
            <dd className="text-right text-ink-800">{product.moq}</dd>
          </div>
        </dl>
        <p className="mt-3 border-t border-dashed border-ink-200 pt-3 text-xs leading-relaxed text-ink-500">
          {product.pack}
        </p>
      </div>
    </article>
  );
}
