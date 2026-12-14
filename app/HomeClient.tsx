"use client";

import { useCallback, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import SequenceScroll from "@/components/SequenceScroll";
import Projects from "@/components/Projects";
import IDCard from "@/components/IDCard";
import About from "@/components/About";
import VTuberLogos from "@/components/VTuberLogos";
import Marquee from "@/components/Marquee";
import Quote from "@/components/Quote";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { IDENTITY } from "@/lib/constants";
import type Lenis from "lenis";

const CustomCursor = dynamic(() => import("@/components/CustomCursor"), {
  ssr: false,
});
const CursorToggle = dynamic(() => import("@/components/CursorToggle"), {
  ssr: false,
});

export default function HomeClient() {
  const lenisRef = useRef<Lenis | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  const handlePreloaderComplete = useCallback(() => {
    if (lenisRef.current) return;
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isFinePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    // Keep native scrolling on touch/mobile and reduced-motion devices for
    // optimal INP/TBT and zero background RAF work.
    if (prefersReduced || !isFinePointer) return;

    let cancelled = false;
    import("lenis").then(({ default: LenisCtor }) => {
      if (cancelled || lenisRef.current) return;
      const lenis = new LenisCtor({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisRef.current = lenis;

      function raf(time: number) {
        lenis.raf(time);
        animationFrameRef.current = requestAnimationFrame(raf);
      }
      animationFrameRef.current = requestAnimationFrame(raf);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <>
      <CustomCursor />
      <Preloader onComplete={handlePreloaderComplete} />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <h1 className="sr-only">{IDENTITY.name}: Portfolio</h1>
        <SequenceScroll />

        {/* First section after sticky canvas — pulls up to overlap SequenceScroll area */}
        <div className="-mt-[100vh] relative z-10">
          <Marquee />
        </div>

        <About />
        <VTuberLogos />

        {/* Fariz-only: 3D ID card */}
        <IDCard />

        <Projects />
        <Quote />
        <Contact />
        <Footer />
        <CursorToggle />
      </main>
    </>
  );
}
