"use client";

import { useState, useRef, useCallback, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface Props {
  images: string[];
  title: string;
  portrait?: boolean;
  imageMode?: "cover" | "contain";
  fallbackFrom?: string;
  fallbackTo?: string;
}

export default function ProjectGallery({
  images,
  title,
  portrait = false,
  imageMode = "cover",
  fallbackFrom = "#8E8AA0",
  fallbackTo = "#6E6A80",
}: Props) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const pointerStartX = useRef(0);
  const prefersReduced = useReducedMotion();

  if (!images.length) {
    return (
      <div
        className="relative w-full mb-5 rounded-xl overflow-hidden select-none flex items-center justify-center"
        style={{
          aspectRatio: "16/9",
          background: `linear-gradient(135deg, ${fallbackFrom} 0%, ${fallbackTo} 100%)`,
        }}
        aria-hidden="true"
      >
        <span className="text-white/35 text-xs font-semibold tracking-widest uppercase">
          {title}
        </span>
      </div>
    );
  }

  const count = images.length;
  const single = count === 1;

  // Memoized so Framer Motion sees stable object references between renders.
  // Only recreated when reduced-motion preference changes.
  const variants = useMemo(
    () => ({
      enter: (dir: number) => ({
        x: prefersReduced ? 0 : dir * 48,
        opacity: 0,
      }),
      center: { x: 0, opacity: 1 },
      exit: (dir: number) => ({
        x: prefersReduced ? 0 : -dir * 48,
        opacity: 0,
      }),
    }),
    [prefersReduced],
  );

  // Stable callbacks — `count` is fixed for a given project, so `go` is
  // effectively never recreated. `handlePointerUp` depends on the stable `go`.
  const go = useCallback(
    (dir: number) => {
      setDirection(dir);
      setCurrent((c) => (c + dir + count) % count);
    },
    [count],
  );

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    pointerStartX.current = e.clientX;
  }, []);

  const handlePointerUp = useCallback(
    (e: React.PointerEvent) => {
      const dx = e.clientX - pointerStartX.current;
      if (dx > 40) go(-1);
      else if (dx < -40) go(1);
    },
    [go],
  );

  const jumpTo = (i: number) => {
    setDirection(i > current ? 1 : -1);
    setCurrent(i);
  };

  if (portrait) {
    return (
      <div
        className="relative w-full mb-5 rounded-xl overflow-hidden select-none group/gallery flex items-center justify-center"
        style={{
          aspectRatio: "16/9",
          touchAction: "pan-y",
          background: `radial-gradient(ellipse at 50% 110%, ${fallbackFrom}28 0%, transparent 65%), #0a0c0b`,
        }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        {/* Phone frame */}
        <div
          className="relative overflow-hidden"
          style={{
            height: "90%",
            aspectRatio: "9 / 19.5",
            borderRadius: "18px",
            border: "1.5px solid rgba(255,255,255,0.18)",
            boxShadow:
              "0 0 0 1px rgba(255,255,255,0.06), 0 16px 48px rgba(0,0,0,0.7), inset 0 0 0 2px rgba(0,0,0,0.6)",
            background: "#000",
          }}
        >
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: EASE }}
              className="absolute inset-0"
            >
              <Image
                src={images[current]}
                alt={`${title} screenshot ${current + 1}`}
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 30vw, 15vw"
                loading="lazy"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {!single && (
          <>
            <button
              onClick={(e) => { e.stopPropagation(); go(-1); }}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-10 p-1.5 rounded-full bg-black/25 border border-white/20 text-white/70 opacity-0 group-hover/gallery:opacity-100 hover:bg-black/40 hover:text-white hover:border-white/40 transition-all duration-200 backdrop-blur-sm"
              aria-label="Previous image"
            >
              <ChevronLeft size={14} strokeWidth={2} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); go(1); }}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-10 p-1.5 rounded-full bg-black/25 border border-white/20 text-white/70 opacity-0 group-hover/gallery:opacity-100 hover:bg-black/40 hover:text-white hover:border-white/40 transition-all duration-200 backdrop-blur-sm"
              aria-label="Next image"
            >
              <ChevronRight size={14} strokeWidth={2} />
            </button>
            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.stopPropagation(); jumpTo(i); }}
                  aria-label={`Go to screenshot ${i + 1}`}
                  className={[
                    "h-1.5 rounded-full transition-opacity duration-250 bg-white",
                    i === current ? "w-4 opacity-90" : "w-1.5 opacity-40",
                  ].join(" ")}
                />
              ))}
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div
      className={[
        "relative w-full mb-5 rounded-xl overflow-hidden select-none group/gallery",
        imageMode === "contain" ? "bg-[#0a0a0c]" : "",
      ].join(" ")}
      style={{ aspectRatio: "16/9", touchAction: "pan-y" }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.3, ease: EASE }}
          className="absolute inset-0"
        >
          <Image
            src={images[current]}
            alt={`${title} screenshot ${current + 1}`}
            fill
            className={imageMode === "contain" ? "object-contain" : "object-cover"}
            sizes="(max-width: 768px) 100vw, 50vw"
            loading="lazy"
          />
        </motion.div>
      </AnimatePresence>

      {!single && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); go(-1); }}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 p-1.5 rounded-full bg-black/25 border border-white/20 text-white/70 opacity-0 group-hover/gallery:opacity-100 hover:bg-black/40 hover:text-white hover:border-white/40 transition-all duration-200 backdrop-blur-sm"
            aria-label="Previous image"
          >
            <ChevronLeft size={14} strokeWidth={2} />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); go(1); }}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 p-1.5 rounded-full bg-black/25 border border-white/20 text-white/70 opacity-0 group-hover/gallery:opacity-100 hover:bg-black/40 hover:text-white hover:border-white/40 transition-all duration-200 backdrop-blur-sm"
            aria-label="Next image"
          >
            <ChevronRight size={14} strokeWidth={2} />
          </button>

          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); jumpTo(i); }}
                aria-label={`Go to screenshot ${i + 1}`}
                className={[
                  // Width changes instantly (no layout animation); only opacity
                  // transitions — compositor-only, no layout recalculation.
                  "h-1.5 rounded-full transition-opacity duration-250 bg-white",
                  i === current ? "w-4 opacity-90" : "w-1.5 opacity-40",
                ].join(" ")}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
