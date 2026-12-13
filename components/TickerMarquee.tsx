import { MARQUEE_ITEMS } from "@/lib/data";

export default function TickerMarquee({
  dark = false,
  slow = false,
}: {
  dark?: boolean;
  slow?: boolean;
}) {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div
      className={`marquee-mask overflow-hidden border-y ${
        dark ? "border-ink-800 bg-ink-900/60" : "border-ink-100 bg-white"
      }`}
    >
      <div className={`marquee-track ${slow ? "marquee-slow" : ""} py-4`}>
        {items.map((item, i) => (
          <span
            key={i}
            className={`mx-5 flex items-center gap-2 whitespace-nowrap text-sm font-medium ${
              dark ? "text-ink-300" : "text-ink-700"
            }`}
          >
            {item}
            <span className="text-brand-500">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
