"use client";

import { QUOTE } from "@/lib/constants";

export default function Quote() {
  return (
    <section
      id="quote"
      data-testid="quote-section"
      className="section-lazy relative z-10 bg-[var(--bg)] px-6 md:px-12 py-32 md:py-44 overflow-hidden"
    >
      <h2 className="sr-only">Quote</h2>
      <span
        className="absolute top-8 left-6 md:left-12 font-display text-[var(--accent)] opacity-15 select-none pointer-events-none"
        style={{ fontSize: "clamp(120px, 20vw, 280px)", lineHeight: 0.8 }}
        aria-hidden="true"
      >
        &ldquo;
      </span>

      <div className="max-w-5xl mx-auto reveal-on-scroll">
        <p className="text-[var(--fg-muted)] font-mono text-xs tracking-wider uppercase mb-10">
          Quote
        </p>

        <blockquote className="relative">
          <p
            className="font-heading font-semibold text-[var(--fg)] leading-tight text-balance"
            style={{ fontSize: "clamp(28px, 5vw, 64px)" }}
          >
            &ldquo;{QUOTE.text}&rdquo;
          </p>

          <footer className="mt-8 flex items-center gap-3">
            <span className="w-12 h-px bg-[var(--accent)]" aria-hidden="true" />
            <span className="text-[var(--fg-muted)] font-body text-sm tracking-wider not-italic">
              {QUOTE.author}
            </span>
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
