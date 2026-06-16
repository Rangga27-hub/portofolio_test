"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const STATS = [
  { value: "4+", label: "Projects shipped to production" },
  { value: "3",  label: "ML models deployed end-to-end" },
  { value: "1",  label: "SaaS founded & serving restaurants" },
  { value: "15+", label: "Technologies in active use" },
];

export default function Numbers() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section className="bg-[var(--color-reading)] py-[var(--spacing-section)] border-b border-[var(--color-reading-border)]">
      <div className="max-w-6xl mx-auto px-6">
        <div
          ref={ref}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--color-reading-border)] rounded-2xl overflow-hidden"
        >
          {STATS.map(({ value, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.65, ease: EASE, delay: i * 0.1 }}
              className="bg-[var(--color-reading)] px-8 py-12 flex flex-col gap-3"
            >
              <span className="font-display font-light text-6xl lg:text-7xl text-[var(--color-text-on-light)] leading-none tracking-tight">
                {value}
              </span>
              <span className="text-sm text-[var(--color-text-on-light-secondary)] leading-snug">
                {label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
