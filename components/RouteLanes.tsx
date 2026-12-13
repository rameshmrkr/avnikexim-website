import Reveal from "./Reveal";
import { DESTINATIONS } from "@/lib/data";
import { Plane, Ship } from "lucide-react";
import Link from "next/link";

/* Stylized hub-and-spoke route visual: India hub → 4 lanes */
const NODES = [
  { id: "usa", x: 180, y: 120, cx: 340, cy: 40 },
  { id: "eu", x: 420, y: 80, cx: 560, cy: 10 },
  { id: "mena", x: 640, y: 130, cx: 700, cy: 120 },
  { id: "uae", x: 800, y: 230, cx: 790, cy: 300 },
];
const HUB = { x: 470, y: 350 };

export default function RouteLanes() {
  return (
    <section className="bg-ink-950 bg-dots-dark py-16 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-brand-400">
            Live trade lanes
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            One hub in India. Four regions covered.
          </h2>
          <p className="mt-4 text-ink-300">
            Every week, cargo leaves our consolidation points in Ahmedabad,
            Mumbai and Delhi bound for these gateways.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-10">
          <div className="relative mx-auto max-w-4xl rounded-3xl border border-ink-700 bg-ink-900/50 p-4 sm:p-8 backdrop-blur">
            <svg viewBox="0 0 960 420" className="w-full h-auto" role="img" aria-label="Export route map from India to USA, Europe, Middle East and UAE">
              <defs>
                <linearGradient id="lane" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#f26722" stopOpacity="0.15" />
                  <stop offset="60%" stopColor="#f26722" />
                  <stop offset="100%" stopColor="#f9c8ae" />
                </linearGradient>
              </defs>

              {/* Lanes */}
              {NODES.map((n) => (
                <path
                  key={n.id}
                  d={`M ${HUB.x} ${HUB.y} Q ${n.cx} ${n.cy} ${n.x} ${n.y}`}
                  fill="none"
                  stroke="url(#lane)"
                  strokeWidth="2"
                  strokeDasharray="8 10"
                  className="animate-dash"
                />
              ))}

              {/* Destination nodes */}
              {NODES.map((n) => {
                const d = DESTINATIONS.find((x) => x.id === n.id)!;
                return (
                  <g key={n.id}>
                    <circle cx={n.x} cy={n.y} r="7" fill="#f26722" />
                    <circle cx={n.x} cy={n.y} r="7" fill="none" stroke="#f26722" strokeWidth="1.5" className="animate-pulse-ring origin-center" style={{ transformBox: "fill-box" }} />
                    <text x={n.x} y={n.y - 18} textAnchor="middle" fill="#fff" fontSize="15" fontWeight="600">
                      {d.flag} {d.name}
                    </text>
                    <text x={n.x} y={n.y + 26} textAnchor="middle" fill="#afa7a2" fontSize="11">
                      Air {d.airTime} · Sea {d.seaTime}
                    </text>
                  </g>
                );
              })}

              {/* India hub */}
              <g>
                <circle cx={HUB.x} cy={HUB.y} r="11" fill="#fff" />
                <circle cx={HUB.x} cy={HUB.y} r="11" fill="none" stroke="#f26722" strokeWidth="3" />
                <circle cx={HUB.x} cy={HUB.y} r="11" fill="none" stroke="#f26722" strokeWidth="1.5" className="animate-pulse-ring origin-center" style={{ transformBox: "fill-box" }} />
                <text x={HUB.x} y={HUB.y + 34} textAnchor="middle" fill="#fff" fontSize="15" fontWeight="700">
                  🇮🇳 INDIA
                </text>
                <text x={HUB.x} y={HUB.y + 52} textAnchor="middle" fill="#afa7a2" fontSize="11">
                  Ahmedabad · Mumbai · Delhi
                </text>
              </g>
            </svg>
          </div>
        </Reveal>

        {/* Lane cards */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DESTINATIONS.map((d, i) => (
            <Reveal key={d.id} delay={i * 0.06}>
              <Link
                href={`/destinations#${d.id}`}
                className="group block rounded-2xl border border-ink-700 bg-ink-900/60 p-5 backdrop-blur transition hover:border-brand-500/60"
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{d.flag}</span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-green-400">
                    ● Weekly
                  </span>
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-white">
                  {d.name}
                </h3>
                <div className="mt-3 space-y-1.5 text-xs text-ink-300">
                  <p className="flex items-center gap-2">
                    <Plane className="h-3.5 w-3.5 text-brand-400" /> {d.airTime}
                  </p>
                  <p className="flex items-center gap-2">
                    <Ship className="h-3.5 w-3.5 text-brand-400" /> {d.seaTime}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
