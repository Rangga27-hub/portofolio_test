"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { stack } from "@/data/stack";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const CATEGORY_LABELS: Record<string, string> = {
  web: "Web & Fullstack",
  ml: "ML & Data",
  tools: "Tools & Platforms",
};

const CATEGORIES = ["web", "ml", "tools"] as const;

export default function Stack() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section
      id="stack"
      className="bg-[var(--color-reading)] py-[var(--spacing-section)] border-t border-[var(--color-reading-border)]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-14 max-w-xl"
        >
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--color-text-on-light-muted)] mb-3">
            Tech stack
          </p>
          <h2 className="font-display font-light text-5xl sm:text-6xl text-[var(--color-text-on-light)] leading-tight tracking-[0.02em]">
            Tools I trust.
          </h2>
        </motion.div>

        <div className="space-y-10">
          {CATEGORIES.map((cat, ci) => {
            const items = stack.filter((s) => s.category === cat);
            return (
              <div key={cat}>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.4, delay: ci * 0.08 }}
                  className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--color-text-on-light-muted)] mb-4"
                >
                  {CATEGORY_LABELS[cat]}
                </motion.p>
                <div className="flex flex-wrap gap-2.5">
                  {items.map((item, i) => (
                    <motion.span
                      key={item.name}
                      initial={{ opacity: 0, y: 12 }}
                      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                      transition={{
                        duration: 0.5,
                        ease: EASE,
                        delay: ci * 0.08 + i * 0.05,
                      }}
                      className="px-4 py-2 rounded-lg border border-[var(--color-reading-border)] bg-white/60 text-sm font-medium text-[var(--color-text-on-light-secondary)] hover:text-[var(--color-text-on-light)] hover:border-[rgba(142,138,160,0.45)] hover:shadow-sm transition-all duration-200"
                    >
                      {item.name}
                    </motion.span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
