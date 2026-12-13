"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { STATS } from "@/lib/data";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const dur = 1400;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - start) / dur, 1);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, reduce]);

  return (
    <span ref={ref}>
      {n}
      <span className="text-brand-400">{suffix}</span>
    </span>
  );
}

export default function Stats({ dark = true }: { dark?: boolean }) {
  return (
    <dl className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
      {STATS.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08, duration: 0.5 }}
          className="text-center"
        >
          <dt className="sr-only">{s.label}</dt>
          <dd
            className={`font-display text-4xl sm:text-5xl font-bold ${
              dark ? "text-white" : "text-ink-900"
            }`}
          >
            <Counter value={s.value} suffix={s.suffix} />
          </dd>
          <p className={`mt-2 text-xs sm:text-sm ${dark ? "text-ink-300" : "text-ink-600"}`}>
            {s.label}
          </p>
        </motion.div>
      ))}
    </dl>
  );
}
