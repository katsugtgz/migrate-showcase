"use client";

import { useEffect, useRef } from "react";
import { useScroll, useTransform, LazyMotion, domAnimation, m } from "motion/react";
import { SEQUENCE_FRAME_COUNT, IDENTITY } from "@/lib/constants";
import { useSequenceCanvas } from "@/hooks/useSequenceCanvas";
import HeroClock from "@/components/HeroClock";

export default function SequenceScroll() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(
    scrollYProgress,
    [0, 1],
    [0, SEQUENCE_FRAME_COUNT - 1],
  );

  const { canvasRef, canvasReady } = useSequenceCanvas(
    frameIndex,
    SEQUENCE_FRAME_COUNT,
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const handleFocusIn = () => {
      container.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    container.addEventListener("focusin", handleFocusIn);
    return () => container.removeEventListener("focusin", handleFocusIn);
  }, []);

  const heroClockRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (v) => {
      if (heroClockRef.current) {
        const op = v <= 0.03 ? 1 : v >= 0.06 ? 0 : 1 - (v - 0.03) / 0.03;
        heroClockRef.current.style.opacity = String(op);
      }
      if (scrollHintRef.current) {
        const op = v >= 0.05 ? 0 : 1 - v / 0.05;
        scrollHintRef.current.style.opacity = String(op);
      }
    });
    return () => {
      unsubscribe();
    };
  }, [scrollYProgress]);

  const op1 = useTransform(scrollYProgress, [0, 0.02, 0.10, 0.16], [0, 1, 1, 0]);
  const op2 = useTransform(scrollYProgress, [0.25, 0.30, 0.42, 0.48], [0, 1, 1, 0]);
  const op3 = useTransform(scrollYProgress, [0.52, 0.58, 0.70, 0.76], [0, 1, 1, 0]);
  const op4 = useTransform(scrollYProgress, [0.82, 0.88, 0.97, 1.0], [0, 1, 1, 0]);

  return (
    <LazyMotion features={domAnimation}>
      <div ref={containerRef} className="relative h-[500vh] bg-[#060709]">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/sequence/hero-poster.webp"
            alt=""
            aria-hidden="true"
            width={1280}
            height={720}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover select-none"
          />

          <canvas
            ref={canvasRef}
            className={`absolute inset-0 h-full w-full transition-opacity duration-200 ${
              canvasReady ? "opacity-100" : "opacity-0"
            }`}
          />

          <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/75 via-black/30 to-transparent pointer-events-none z-10" />
          <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-b from-transparent to-[var(--bg)] pointer-events-none z-10" />

          <div ref={heroClockRef} className="absolute inset-0 pointer-events-none z-20">
            <HeroClock />
          </div>

          <m.div
            style={{ opacity: op1 }}
            className="absolute inset-0 flex flex-col items-start justify-end pb-24 pl-8 md:pl-16 pointer-events-none text-left z-20"
          >
            <p className="text-white/80 font-mono text-xs mb-4 drop-shadow-md">
              My name is
            </p>
            <p
              className="font-heading font-semibold text-white leading-none"
              style={{ fontSize: "clamp(40px, 8vw, 96px)", textShadow: "0 2px 20px rgba(0,0,0,0.8)" }}
            >
              {IDENTITY.alias}
            </p>
            <p className="text-white/90 font-mono text-sm mt-5 drop-shadow-md">
              {IDENTITY.role}
            </p>
          </m.div>

          <m.div
            style={{ opacity: op2 }}
            className="absolute inset-0 flex flex-col justify-center px-8 md:px-16 pointer-events-none max-w-lg z-20"
          >
            <p className="text-white/80 font-mono text-xs mb-4 drop-shadow-md">
              About
            </p>
            <p
              className="font-heading font-semibold text-white leading-tight"
              style={{ fontSize: "clamp(22px, 3.5vw, 42px)", textShadow: "0 2px 20px rgba(0,0,0,0.8)" }}
            >
              {IDENTITY.description}
            </p>
          </m.div>

          <m.div
            style={{ opacity: op3 }}
            className="absolute inset-0 flex flex-col justify-center items-end px-6 md:px-20 pointer-events-none text-right max-w-lg ml-auto z-20"
          >
            <p className="text-white/80 font-mono text-xs mb-4 drop-shadow-md">
              Philosophy
            </p>
            <p
              className="font-heading font-semibold text-white leading-tight"
              style={{ fontSize: "clamp(24px, 4vw, 48px)", textShadow: "0 2px 20px rgba(0,0,0,0.8)" }}
            >
              {IDENTITY.motto}
            </p>
          </m.div>

          <m.div
            style={{ opacity: op4 }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none z-20"
          >
            <p
              className="font-heading font-semibold text-white leading-tight mb-8"
              style={{ fontSize: "clamp(28px, 5vw, 60px)", textShadow: "0 2px 20px rgba(0,0,0,0.8)" }}
            >
              Let&apos;s build
              <br />
              something great.
            </p>
            <a
              href={`mailto:${IDENTITY.email}`}
              className="pointer-events-auto scroll-mt-4 inline-flex items-center gap-3 border border-white/35 rounded-full px-8 py-4 font-body text-white text-sm hover:border-[var(--accent)] hover:text-[var(--accent)] transition-[border-color,color,transform] duration-300 active:scale-95 backdrop-blur-sm bg-black/35"
            >
              <span>{IDENTITY.email}</span>
            </a>
          </m.div>

          <div
            ref={scrollHintRef}
            data-testid="scroll-cta"
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none z-20"
          >
            <p className="text-white/90 text-xs font-mono tracking-widest uppercase drop-shadow-md">
              Scroll
            </p>
            <div className="w-px h-7 bg-white/80 scroll-cue-line shadow-[0_0_10px_rgba(0,0,0,0.6)]" />
          </div>
        </div>
      </div>
    </LazyMotion>
  );
}
