"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { useViewportState } from "@/hooks/useViewportState";

const CARD_NAME = "Spellshand";

const IDCardScene = dynamic(
  () =>
    import("@/components/IDCardScene").then((mod) => ({
      default: mod.IDCardScene,
    })),
  { ssr: false },
);

function StaticCard({ isDark }: { isDark: boolean }) {
  return (
    <div className="flex items-center justify-center h-full px-4">
      <div
        className={`rounded-xl border p-6 sm:p-8 max-w-xs sm:max-w-sm shadow-sm transition-transform duration-300 hover:-translate-y-1 ${
          isDark
            ? "bg-[#171A1F] border-[var(--border)]"
            : "bg-[var(--bg)] border-[var(--border)]"
        }`}
      >
        <div
          className="h-1.5 w-[calc(100%+3rem)] -mx-6 sm:-mx-8 -mt-6 sm:-mt-8 mb-4 sm:mb-6 rounded-t-xl bg-[var(--accent)]"
        />
        <h3 className="text-xl sm:text-2xl font-bold text-[var(--fg)]">
          {CARD_NAME}
        </h3>
        <p className="text-sm mt-1 text-[var(--fg-muted)]">
          Vercel Ship 2024 style badge
        </p>
        <p className="font-mono text-xs mt-2 text-[var(--fg-muted)]">
          Interactive badge
        </p>
        <p className="text-xs italic mt-4 sm:mt-6 text-[var(--fg-muted)]">
          &ldquo;Drag the badge; rope and card follow physics.&rdquo;
        </p>
        <p className="font-mono text-xs mt-1.5 text-[var(--fg-muted)]">
          {CARD_NAME.toLowerCase()}
        </p>
      </div>
      <p className="sr-only">Interactive 3D card is available on larger screens without reduced motion preference.</p>
    </div>
  );
}

export default function IDCard() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const { prefersReducedMotion, isSmallViewport } = useViewportState();
  const useStaticCard = prefersReducedMotion || isSmallViewport;

  const sectionRef = useRef<HTMLElement>(null);
  const [shouldMount3D, setShouldMount3D] = useState(false);

  // Defer loading heavy Three.js + Rapier WASM bundle until user nears #id-card.
  useEffect(() => {
    if (useStaticCard || shouldMount3D) return;
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      const id = window.setTimeout(() => setShouldMount3D(true), 0);
      return () => window.clearTimeout(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMount3D(true);
          observer.disconnect();
        }
      },
      { rootMargin: "500px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [useStaticCard, shouldMount3D]);

  return (
    <section
      id="id-card"
      ref={sectionRef}
      className="relative z-10 bg-[#E8E8E8] dark:bg-[#1a1a1a] h-screen w-full overflow-hidden"
    >
      <div className="absolute top-8 left-8 z-10">
        <p className="text-[#555] dark:text-[var(--fg-muted)] font-mono text-xs uppercase tracking-wider">
          my card
        </p>
      </div>
      {useStaticCard ? (
        <StaticCard isDark={isDark} />
      ) : shouldMount3D ? (
        <IDCardScene isMobile={isSmallViewport} isDark={isDark} />
      ) : (
        <div className="flex items-center justify-center h-full">
          <p className="font-mono text-xs text-[#555] dark:text-[var(--fg-muted)]">
            Interactive 3D badge
          </p>
        </div>
      )}
    </section>
  );
}
