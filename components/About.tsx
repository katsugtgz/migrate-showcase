"use client";

import { ABOUT_COPY } from "@/lib/constants";

const READABLE_TEXT = ABOUT_COPY.body;

export default function About() {
  return (
    <section
      id="about"
      className="section-lazy relative z-10 bg-[var(--bg)] px-6 md:px-12 py-24 md:py-40"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="sr-only">About</h2>
        <p className="text-[var(--fg-muted)] font-mono text-xs tracking-wider uppercase mb-10 reveal-on-scroll">
          About
        </p>

        <p data-testid="about-readable-text" className="sr-only">
          {READABLE_TEXT}
        </p>

        <div
          data-testid="about-glitch-text"
          aria-hidden="true"
          className="relative font-heading font-semibold text-[var(--fg)] leading-[1.18] tracking-tight about-glitch-container reveal-on-scroll"
          style={{ fontSize: "clamp(24px, 3.8vw, 50px)" }}
        >
          <p className="text-pretty">{READABLE_TEXT}</p>
        </div>

        <div className="mt-14 flex flex-wrap gap-3 reveal-on-scroll">
          {ABOUT_COPY.skills.map((skill) => (
            <span
              key={skill}
              className="border border-[var(--border)] rounded-full px-4 py-2 text-[var(--fg-muted)] font-body text-sm transition-[border-color,color,transform] duration-200 hover:border-[var(--accent)] hover:text-[var(--fg)] hover:-translate-y-0.5"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
