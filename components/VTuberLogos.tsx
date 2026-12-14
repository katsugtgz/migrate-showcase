"use client";

import { useState } from "react";
import { TECH_LOGOS } from "@/lib/constants";

const MARQUEE_ITEMS = [...TECH_LOGOS, ...TECH_LOGOS].map((item, i) => ({
  ...item,
  uid: `tech-${item.name}-${i}`,
}));

function LogoItem({
  name,
  mark,
  color,
}: {
  name: string;
  mark: string;
  color: string;
}) {
  return (
    <div
      data-testid="tech-logo"
      className="relative flex-shrink-0 size-40 md:size-44 flex items-center justify-center"
    >
      <div
        role="img"
        aria-label={`${name} logo`}
        className="size-28 md:size-32 rounded-2xl flex items-center justify-center p-3 shadow-sm transition-transform duration-300 ease-out hover:-translate-y-1.5 hover:scale-105"
        style={{ backgroundColor: color }}
      >
        <span
          aria-hidden="true"
          className="font-heading font-semibold text-2xl md:text-3xl tracking-tight text-white"
        >
          {mark}
        </span>
      </div>
    </div>
  );
}

export default function VTuberLogos() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section
      id="tools"
      className="section-lazy relative z-10 bg-[var(--bg)] py-24 md:py-32"
    >
      <div className="text-center mb-14 reveal-on-scroll">
        <p className="text-[var(--fg-muted)] font-mono text-xs tracking-wider uppercase mb-3">
          Tech stack
        </p>
        <h2 className="text-[var(--fg)] font-heading font-semibold text-3xl md:text-4xl">
          Tools I Use
        </h2>
      </div>

      <span className="sr-only">
        Tools I use: {TECH_LOGOS.map((l) => l.name).join(", ")}
      </span>

      {/* Animated marquee */}
      <div
        data-paused={isPaused ? "true" : "false"}
        className="marquee-container relative overflow-hidden motion-safe:block hidden"
      >
        <button
          type="button"
          onClick={() => setIsPaused((p) => !p)}
          className="absolute top-2 right-4 z-20 size-11 rounded-full border border-[var(--border)] bg-[var(--bg)]/85 flex items-center justify-center text-[var(--fg)] text-xs hover:border-[var(--accent)] transition-colors backdrop-blur-sm"
          aria-label={isPaused ? "Play tool logos animation" : "Pause tool logos animation"}
        >
          {isPaused ? "▶" : "❚❚"}
        </button>
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[var(--bg)] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[var(--bg)] to-transparent z-10 pointer-events-none" />
        <div
          className="marquee-track gap-6 md:gap-10"
          style={{ ["--marquee-duration" as string]: "32s" }}
          aria-hidden="true"
        >
          {MARQUEE_ITEMS.map((logo) => (
            <LogoItem
              key={logo.uid}
              name={logo.name}
              mark={logo.mark}
              color={logo.color}
            />
          ))}
        </div>
      </div>

      {/* Reduced-motion: static grid */}
      <div className="motion-safe:hidden flex flex-wrap justify-center gap-6 md:gap-8 px-8">
        {TECH_LOGOS.map((logo) => (
          <LogoItem
            key={logo.name}
            name={logo.name}
            mark={logo.mark}
            color={logo.color}
          />
        ))}
      </div>
    </section>
  );
}
