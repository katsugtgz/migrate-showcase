"use client";

import { useState } from "react";
import { PROJECTS, PROJECT_CATEGORIES } from "@/lib/constants";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import Image from "next/image";
import Link from "next/link";

const THUMBNAIL_MAP: Record<string, string> = {
  dea: "/projects/dea.svg",
  space: "/projects/space.svg",
  avogado6: "/projects/avogado6.svg",
  "gak-ngotak": "/projects/gak-ngotak.svg",
};

type Category = (typeof PROJECT_CATEGORIES)[number];

export default function ProjectsClient() {
  const [active, setActive] = useState<Category>("ALL");

  const visibleProjects =
    active === "ALL"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === active);

  return (
    <>
      <CustomCursor />
      <Navbar />
      <main
        id="main"
        tabIndex={-1}
        data-testid="projects-page"
        className="min-h-screen bg-[var(--bg)] pt-32 pb-24 px-6 md:px-12"
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 hero-enter">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[var(--fg-muted)] font-mono text-xs mb-8 hover:text-[var(--accent)] transition-colors min-h-11"
              data-testid="back-home"
            >
              <span aria-hidden="true">←</span> Back
            </Link>
            <p className="text-[var(--fg-muted)] font-mono text-xs tracking-wider uppercase mb-3">
              Selected work
            </p>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h1
                className="font-heading font-semibold text-[var(--fg)] leading-none"
                style={{ fontSize: "clamp(36px, 6vw, 72px)" }}
              >
                Projects
              </h1>
              <p className="font-mono text-xs text-[var(--fg-muted)] tabular-nums" aria-live="polite">
                Showing {visibleProjects.length} of {PROJECTS.length}
              </p>
            </div>
          </div>

          <div
            className="mb-12 flex flex-wrap gap-2 hero-enter-delayed"
            data-testid="category-filters"
            role="group"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const count =
                cat === "ALL"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === cat).length;

              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActive(cat)}
                  aria-pressed={active === cat}
                  data-testid={`filter-${cat.toLowerCase().replace(/\//g, "-")}`}
                  className={`rounded-full px-5 py-2.5 min-h-11 font-mono text-xs border transition-[background-color,border-color,color,transform] duration-200 active:scale-95 ${
                    active === cat
                      ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                      : "border-[var(--border)] text-[var(--fg-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  }`}
                >
                  {cat} <span className="opacity-70 ml-1">({count})</span>
                </button>
              );
            })}
          </div>

          <div
            className="flex flex-col border-t border-[var(--border)]"
            data-testid="project-list"
          >
            {visibleProjects.length > 0 ? (
              visibleProjects.map((project, i) => {
                const thumbnailSrc =
                  THUMBNAIL_MAP[project.title] ?? project.imageUrl;

                return (
                  <a
                    key={project.title}
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="project-card"
                    className="group relative flex items-center justify-between gap-6 py-8 px-4 border-b border-[var(--border)] transition-[padding,background-color] duration-300 ease-out hover:px-6 md:hover:px-8 hover:bg-[var(--accent-dim)] focus-visible:bg-[var(--accent-dim)]"
                  >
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

                    <div className="relative z-10 flex items-start gap-5 md:gap-8 min-w-0">
                      <span className="font-mono text-xs text-[var(--fg-muted)] pt-2 tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <h2
                          className="font-heading font-semibold text-[var(--fg)] group-hover:text-[var(--accent)] group-focus-visible:text-[var(--accent)] transition-colors leading-none"
                          style={{ fontSize: "clamp(28px, 5vw, 54px)" }}
                        >
                          {project.displayTitle ?? project.title}
                        </h2>
                        <p className="font-mono text-xs mt-2.5 text-[var(--fg-muted)]">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="relative z-10 flex items-center gap-3 sm:gap-5 shrink-0">
                      <span className="hidden sm:inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 font-mono text-[11px] text-[var(--fg-muted)]">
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
              })
            ) : (
              <div className="py-24 text-center">
                <p className="text-[var(--fg-muted)] font-mono text-xs">
                  No projects in this category yet.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
