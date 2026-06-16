"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function Para({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px" });
  return (
    <motion.p
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.75, ease: EASE, delay }}
      className="text-lg sm:text-xl leading-[1.75] text-[var(--color-text-on-light-secondary)] mb-7 last:mb-0"
    >
      {children}
    </motion.p>
  );
}

export default function Story() {
  const headRef = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, margin: "-10% 0px" });

  const ctaRef = useRef<HTMLDivElement>(null);
  const ctaInView = useInView(ctaRef, { once: true, margin: "-10% 0px" });

  return (
    <section
      id="story"
      className="bg-[var(--color-reading)] py-[var(--spacing-section)]"
    >
      <div className="max-w-3xl mx-auto px-6">
        {/* Heading block */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 28 }}
          animate={headInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mb-14"
        >
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--color-text-on-light-muted)] mb-5">
            How I got here
          </p>
          <h2 className="font-display font-light text-5xl sm:text-6xl lg:text-7xl text-[var(--color-text-on-light)] leading-[1.06] tracking-[0.02em] mb-6">
            I don&apos;t just write code.
            <br />
            I fix real problems.
          </h2>
          <p className="text-xl sm:text-2xl text-[var(--color-text-on-light-secondary)] leading-relaxed font-normal">
            The story starts with a restaurant owner in Jakarta and a stack of
            paper order slips.
          </p>
        </motion.div>

        {/* Narrative */}
        <div className="mb-14">
          <Para delay={0.05}>
            I started building software not because I had a plan, but because I
            could see a problem that needed fixing. Restaurants in Jakarta —
            small, family-run places — were drowning in paper menus, missed
            orders, and handwritten cashier sheets. I knew there was a better
            way. That frustration became TymiY: a QR-based ordering SaaS I
            designed, built, and shipped as a third-year Software Engineering
            student.
          </Para>

          <Para delay={0.1}>
            That experience taught me what software actually means when it
            matters. Shipping to real restaurants — real owners, real errors at
            7 PM on a Friday night — breaks you out of tutorial land fast. You
            learn to think in systems that don&apos;t fall over, in UX that a
            non-technical cashier can figure out in under 30 seconds. You learn
            to own the problem end-to-end.
          </Para>

          <Para delay={0.15}>
            In parallel, I got pulled into machine learning — not because it
            was fashionable, but because the problems were genuinely hard in a
            different way. Detecting fraudulent job listings. Classifying
            emotions from text in real time. Building stacking ensembles that
            outperform single-model baselines on stock forecasting. These
            projects forced me to think statistically, not just
            architecturally.
          </Para>

          <Para delay={0.2}>
            Today I sit at the intersection of those two worlds: a fullstack
            engineer who can build the product, and an ML practitioner who can
            make it intelligent. I&apos;m looking for the environment where that
            combination matters — where I can move fast, learn from the best,
            and build something worth using.
          </Para>
        </div>

        {/* CTA */}
        <motion.div
          ref={ctaRef}
          initial={{ opacity: 0, y: 16 }}
          animate={ctaInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
        >
          <button
            suppressHydrationWarning
            onClick={() =>
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[var(--color-accent)] text-white text-sm font-semibold hover:bg-[var(--color-accent-hover)] hover:shadow-[0_0_20px_rgba(208,106,76,0.30)] transition-all duration-300"
          >
            See my projects
            <ArrowRight size={15} />
          </button>
          <button
            suppressHydrationWarning
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="text-sm font-semibold text-[var(--color-text-on-light-secondary)] hover:text-[var(--color-text-on-light)] transition-colors"
          >
            Or get in touch →
          </button>
        </motion.div>
      </div>
    </section>
  );
}
