"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { ArrowDown, Globe, Package, Rocket } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function fade(delay: number, y = 24) {
  return {
    initial: { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: EASE, delay },
  } as const;
}

const CHIPS = [
  { icon: Globe,   label: "Fullstack + ML" },
  { icon: Package, label: "4 projects shipped" },
  { icon: Rocket,  label: "Founder @ TymiY" },
];

export default function Hero() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [imgError, setImgError] = useState(false);

  /* ── Mouse-reactive warm bloom ── */
  const rawX = useMotionValue(0.15);
  const rawY = useMotionValue(0.80);
  const springX = useSpring(rawX, { stiffness: 38, damping: 22 });
  const springY = useSpring(rawY, { stiffness: 38, damping: 22 });
  const bloomLeft = useTransform(springX, [0, 1], ["5%",  "90%"]);
  const bloomTop  = useTransform(springY, [0, 1], ["8%",  "92%"]);

  useEffect(() => {
    if (prefersReduced) return;
    const el = sectionRef.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      rawX.set((e.clientX - rect.left) / rect.width);
      rawY.set((e.clientY - rect.top)  / rect.height);
    };
    el.addEventListener("pointermove", onMove, { passive: true });
    return () => el.removeEventListener("pointermove", onMove);
  }, [rawX, rawY, prefersReduced]);

  /* ── Scroll-driven portrait card ── */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const cardRotateY = useTransform(scrollYProgress, [0, 0.75], [0,  28]);
  const cardRotateX = useTransform(scrollYProgress, [0, 0.75], [0,   8]);
  const cardScale   = useTransform(scrollYProgress, [0, 0.5],  [1, 1.07]);
  const cardY       = useTransform(scrollYProgress, [0, 1],    [0, -48]);
  const cardShadow  = useTransform(
    scrollYProgress,
    [0, 0.5],
    [
      "0px 8px 32px 0px rgba(208,106,76,0.08)",
      "0px 28px 72px 0px rgba(208,106,76,0.35)",
    ]
  );

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen overflow-hidden"
    >
      {/* Animated cool-lift overlay */}
      <div
        className="absolute inset-0 z-0 pointer-events-none mesh-animate"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 82% 10%, rgba(214,210,222,0.45) 0%, transparent 60%)," +
            "radial-gradient(ellipse 55% 48% at 8% 10%, rgba(142,138,160,0.28) 0%, transparent 52%)",
          animation: "coolDrift 38s ease-in-out infinite",
        }}
        aria-hidden="true"
      />

      {/* Mouse-reactive warm bloom */}
      <motion.div
        className="absolute z-0 pointer-events-none mesh-animate"
        style={{
          left: bloomLeft,
          top:  bloomTop,
          translateX: "-50%",
          translateY: "-50%",
          width:  "62%",
          height: "56%",
          background:
            "radial-gradient(ellipse 100% 100% at 50% 55%, rgba(232,196,160,0.38) 0%, rgba(224,155,125,0.18) 45%, transparent 75%)",
          filter: "blur(52px)",
        }}
        aria-hidden="true"
      />

      {/* Thin geometric accents */}
      <div
        className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <svg
          className="absolute top-[10%] right-[6%] w-[260px] h-[260px] opacity-[0.11]"
          viewBox="0 0 260 260"
          fill="none"
        >
          <circle cx="130" cy="130" r="129" stroke="white" strokeWidth="0.75" />
          <circle cx="130" cy="130" r="91"  stroke="white" strokeWidth="0.5"  />
          <circle cx="130" cy="130" r="52"  stroke="white" strokeWidth="0.4"  />
        </svg>
        <svg
          className="absolute bottom-[18%] left-[4%] w-[155px] h-[155px] opacity-[0.07]"
          viewBox="0 0 155 155"
          fill="none"
        >
          <rect x="1"  y="1"  width="153" height="153" stroke="white" strokeWidth="0.75" />
          <rect x="17" y="17" width="121" height="121" stroke="white" strokeWidth="0.5"  />
        </svg>
      </div>

      {/* Main content — two-column at lg+ */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-[1fr_auto] gap-12 lg:gap-20 items-center w-full py-28 lg:py-0">

          {/* Left — text */}
          <div className="text-center lg:text-left">
            <motion.p
              {...fade(0, 16)}
              className="text-[var(--color-text-secondary)] text-xs font-semibold tracking-[0.28em] uppercase mb-8"
            >
              Software Engineer · ML Practitioner · Founder
            </motion.p>

            <motion.h1
              {...fade(0.1, 28)}
              className="font-display font-light text-6xl sm:text-7xl lg:text-7xl xl:text-8xl text-[var(--color-text-primary)] leading-[1.04] tracking-[0.03em] mb-6"
            >
              I build things
              <br />
              <em
                className="not-italic font-normal"
                style={{ color: "var(--color-accent)" }}
              >
                that actually ship.
              </em>
            </motion.h1>

            <motion.p
              {...fade(0.2, 20)}
              className="text-lg sm:text-xl text-[var(--color-text-secondary)] max-w-lg mx-auto lg:mx-0 mb-10 leading-relaxed"
            >
              Fullstack web, production ML, and a SaaS I founded — built from
              Jakarta, deployed to the world.
            </motion.p>

            {/* CTAs */}
            <motion.div
              {...fade(0.3, 16)}
              className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4 mb-12"
            >
              <button
                onClick={() =>
                  document
                    .getElementById("projects")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="px-8 py-3.5 rounded-lg bg-[var(--color-accent)] text-white font-semibold text-sm hover:bg-[var(--color-accent-hover)] hover:shadow-[0_0_28px_rgba(208,106,76,0.45)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
              >
                View my work
              </button>
              <button
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="px-8 py-3.5 rounded-lg border border-[var(--color-card-border)] text-[var(--color-text-secondary)] font-semibold text-sm hover:border-white/35 hover:text-[var(--color-text-primary)] hover:bg-white/5 backdrop-blur-sm transition-all duration-300"
              >
                Get in touch
              </button>
            </motion.div>

            {/* Frosted glass stat chips */}
            <motion.div
              {...fade(0.45, 12)}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3"
            >
              {CHIPS.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--color-card-border)] bg-[var(--color-card)] backdrop-blur-sm text-[var(--color-text-secondary)] text-xs font-medium"
                >
                  <Icon size={13} className="text-[var(--color-text-primary)] opacity-70" />
                  {label}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right — portrait card with scroll-driven 3D */}
          <motion.div
            {...fade(0.2, 32)}
            className="flex items-center justify-center lg:justify-end shrink-0"
          >
            {/* Perspective wrapper — required parent for 3D rotateY/X to look correct */}
            <div style={{ perspective: 1000 }}>
              <motion.div
                className="relative rounded-2xl border border-[var(--color-card-border)] bg-[var(--color-card)] backdrop-blur-md p-3 w-52 sm:w-60 lg:w-64 xl:w-72 overflow-hidden"
                style={{
                  rotateY:   prefersReduced ? 0 : cardRotateY,
                  rotateX:   prefersReduced ? 0 : cardRotateX,
                  scale:     prefersReduced ? 1 : cardScale,
                  y:         prefersReduced ? 0 : cardY,
                  boxShadow: prefersReduced
                    ? "0px 8px 32px 0px rgba(208,106,76,0.08)"
                    : cardShadow,
                }}
              >
                {imgError ? (
                  /* Placeholder shown until public/portrait.png is placed */
                  <div className="rounded-xl aspect-[4/5] bg-gradient-to-br from-white/8 to-white/2 flex items-center justify-center select-none">
                    <span className="font-display font-light text-7xl text-[var(--color-text-primary)] opacity-20 tracking-widest">
                      R
                    </span>
                  </div>
                ) : (
                  <Image
                    src="/potrait.png"
                    alt="Portrait of Rangga — pencil sketch"
                    width={320}
                    height={400}
                    priority
                    onError={() => setImgError(true)}
                    className="rounded-xl w-full h-auto block"
                  />
                )}

                {/* Subtle specular highlight — simulates card surface sheen */}
                <div
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255,255,255,0.09) 0%, transparent 55%)",
                  }}
                  aria-hidden="true"
                />
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-[var(--color-text-muted)]"
        aria-hidden="true"
      >
        <motion.div
          animate={prefersReduced ? {} : { y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
        >
          <ArrowDown size={18} strokeWidth={1.5} />
        </motion.div>
      </motion.div>
    </section>
  );
}
