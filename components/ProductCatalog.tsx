"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PRODUCTS, CATEGORIES } from "@/lib/data";
import ProductCard from "./ProductCard";

const FILTERS = [{ id: "all", name: "All Products" }, ...CATEGORIES];

export default function ProductCatalog() {
  const [active, setActive] = useState("all");
  const list =
    active === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === active);

  return (
    <div>
      {/* Filter chips */}
      <div
        role="tablist"
        aria-label="Product categories"
        className="flex flex-wrap justify-center gap-2"
      >
        {FILTERS.map((f) => {
          const on = active === f.id;
          return (
            <button
              key={f.id}
              role="tab"
              aria-selected={on}
              onClick={() => setActive(f.id)}
              className={`rounded-full px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-medium transition min-h-[40px] ${
                on
                  ? "bg-brand-500 text-white shadow-lg shadow-brand-500/25"
                  : "bg-white text-ink-700 border border-ink-200 hover:border-brand-400 hover:text-brand-600"
              }`}
            >
              {f.name}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <motion.ul
        layout
        className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 list-none p-0"
      >
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.li
              key={p.name}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
            >
              <ProductCard product={p} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <p className="mt-8 text-center text-sm text-ink-500">
        Showing {list.length} of {PRODUCTS.length} products · Need something not
        listed?{" "}
        <a href="/contact" className="font-semibold text-brand-600 hover:underline">
          Ask us — we source on request.
        </a>
      </p>
    </div>
  );
}
