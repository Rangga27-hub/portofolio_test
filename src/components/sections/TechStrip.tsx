"use client";

import { motion } from "framer-motion";

const TECHS = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  "PyTorch",
  "FastAPI",
  "Supabase",
  "TensorFlow",
  "scikit-learn",
];

export default function TechStrip() {
  return (
    <section
      aria-label="Technologies"
      className="bg-[var(--color-reading)] border-y border-[var(--color-reading-border)] py-5 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
          {TECHS.map((tech, i) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="text-sm font-semibold tracking-wide text-[var(--color-text-on-light-muted)] hover:text-[var(--color-text-on-light-secondary)] transition-colors select-none"
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
