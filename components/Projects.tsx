"use client";

import { PROJECTS } from "@/lib/constants";
import Link from "next/link";
import Image from "next/image";

const THUMBNAIL_MAP: Record<string, string> = {
  dea: "/projects/dea.svg",
  space: "/projects/space.svg",
  avogado6: "/projects/avogado6.svg",
  "gak-ngotak": "/projects/gak-ngotak.svg",
};

export default function Projects() {
  return (
    <section
      id="projects"
      className="section-lazy relative z-10 bg-[var(--bg)] px-6 md:px-12 py-24 md:py-32"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4 reveal-on-scroll">
          <div>
            <p className="text-[var(--fg-muted)] font-mono text-xs tracking-wider uppercase mb-3">
              Selected work
            </p>
            <h2
              className="font-heading font-semibold text-[var(--fg)] leading-none"
              style={{ fontSize: "clamp(36px, 6vw, 72px)" }}
            >
              Projects
            </h2>
          </div>
          <p className="font-mono text-xs text-[var(--fg-muted)]">
            {String(PROJECTS.length).padStart(2, "0")} featured repositories
          </p>
        </div>

        <div className="flex flex-col border-t border-[var(--border)]">
          {PROJECTS.map((project, i) => {
            const thumbnailSrc =
              THUMBNAIL_MAP[project.title] ?? project.imageUrl;

            return (
              <a
                key={project.title}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="project-card"
                className="group relative flex items-center justify-between gap-6 border-b border-[var(--border)] py-8 px-4 transition-[padding,background-color] duration-300 ease-out hover:px-6 md:hover:px-8 hover:bg-[var(--accent-dim)] focus-visible:bg-[var(--accent-dim)] reveal-on-scroll"
              >
                {/* Floating thumbnail preview on desktop hover */}
                <div
                  className="absolute z-20 pointer-events-none hidden md:block"
                  style={{ top: "50%", left: "62%", transform: "translateY(-50%)" }}
                >
                  <div className="scale-90 -rotate-6 opacity-0 transition-[opacity,transform] duration-300 ease-out group-hover:scale-100 group-hover:-rotate-3 group-hover:opacity-100 motion-reduce:transition-none">
                    <Image
                      src={thumbnailSrc}
                      alt=""
                      width={256}
                      height={160}
                      loading="lazy"
                      aria-hidden="true"
                      className="w-56 h-36 rounded-xl object-cover shadow-2xl border border-[var(--border)]"
                    />
                  </div>
                </div>

                {/* Left: index + title + metadata */}
                <div className="relative z-10 flex items-start gap-5 md:gap-8 min-w-0">
                  <span className="font-mono text-xs text-[var(--fg-muted)] pt-2 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h3
                      className="font-heading font-semibold text-[var(--fg)] group-hover:text-[var(--accent)] leading-none transition-colors duration-200"
                      style={{ fontSize: "clamp(28px, 5vw, 54px)" }}
                    >
                      {project.displayTitle ?? project.title}
                    </h3>
                    <p className="font-mono text-xs mt-2.5 text-[var(--fg-muted)]">
                      {project.subtitle}
                    </p>
                  </div>
                </div>

                {/* Right: tech pill + year + directional arrow */}
                <div className="relative z-10 flex items-center gap-3 sm:gap-5 shrink-0">
                  <span className="hidden sm:inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 font-mono text-[11px] text-[var(--fg-muted)] transition-colors duration-200 group-hover:border-[var(--accent)] group-hover:text-[var(--fg)]">
                    {project.tech}
                  </span>
                  <span className="font-mono text-xs text-[var(--fg-muted)] tabular-nums">
                    {project.year}
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex size-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--fg)] transition-[border-color,color,transform] duration-200 group-hover:border-[var(--accent)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    ↗
                  </span>
                </div>
              </a>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center reveal-on-scroll">
          <Link
            href="/projects"
            data-testid="projects-see-more"
            className="inline-flex items-center gap-2 border border-[var(--border)] rounded-full px-8 py-3.5 font-mono text-[var(--fg)] text-sm hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:border-[var(--accent)] focus-visible:text-[var(--accent)] active:scale-95 transition-[border-color,color,transform] duration-200"
          >
            <span>View all projects</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
