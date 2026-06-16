"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Globe, Brain, Rocket } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const PILLARS = [
  {
    icon: Globe,
    title: "Fullstack Web",
    body: "React, Next.js, Node, Supabase — I build from data model to deployed UI, owning the full stack without hand-offs.",
  },
  {
    icon: Brain,
    title: "ML & NLP",
    body: "PyTorch, scikit-learn, FastAPI — production-deployed models for emotion detection, fake-job classification, and time-series forecasting.",
  },
  {
    icon: Rocket,
    title: "Founder Mindset",
    body: "TymiY taught me that code is a means, not the end. I think in products, users, and outcomes — not just implementations.",
  },
];

export default function Pillars() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });

  return (
    <section
      id="pillars"
      className="py-[var(--spacing-section)]"
      /* Transparent — the fixed luminous mesh shows through */
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Section heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="text-center mb-20"
        >
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--color-text-secondary)] mb-4">
            What I bring
          </p>
          <h2 className="font-display font-light text-5xl sm:text-6xl text-[var(--color-text-primary)] leading-tight tracking-[0.02em]">
            Three disciplines.
            <br />
            One engineer.
          </h2>
        </motion.div>

        {/* Frosted glass pillar cards */}
        <div className="grid md:grid-cols-3 gap-4">
          {PILLARS.map(({ icon: Icon, title, body }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
              transition={{ duration: 0.7, ease: EASE, delay: (i + 1) * 0.12 }}
              className="group rounded-2xl border border-[var(--color-card-border)] bg-[var(--color-card)] backdrop-blur-md p-10 lg:p-12 flex flex-col gap-6 hover:border-white/30 hover:bg-white/15 hover:shadow-[0_8px_40px_rgba(232,196,160,0.15)] transition-all duration-400"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl border border-[var(--color-card-border)] text-[var(--color-text-primary)] opacity-80 group-hover:opacity-100 group-hover:border-white/30 transition-all duration-300">
                <Icon size={22} strokeWidth={1.25} />
              </div>
              <div>
                <h3 className="font-display font-light text-2xl text-[var(--color-text-primary)] tracking-[0.02em] mb-3">
                  {title}
                </h3>
                <p className="text-[var(--color-text-secondary)] leading-relaxed text-sm">
                  {body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
