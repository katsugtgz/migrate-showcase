"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import { MARQUEE_ROWS } from "@/lib/constants";

const SEPARATOR = "✦";
const STORAGE_KEY = "marquee-paused";

function subscribeToMarqueePreference(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

function getMarqueePreference() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

function MarqueeRow({
  items,
  reverse,
}: {
  items: readonly string[];
  reverse: boolean;
}) {
  const doubled = [...items, ...items];

  return (
    <div
      data-testid="role-marquee-row"
      className="relative overflow-hidden"
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[var(--bg)] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[var(--bg)] to-transparent" />

      <div
        className={
          reverse
            ? "marquee-track-reverse gap-12 pr-12 whitespace-nowrap"
            : "marquee-track gap-12 pr-12 whitespace-nowrap"
        }
      >
        {doubled.map((text, i) => (
          <span
            key={`${Math.floor(i / items.length)}-${text}`}
            className="font-heading font-bold text-[var(--fg)] text-sm tracking-[0.3em] uppercase flex-shrink-0 flex items-center gap-12 pr-12"
          >
            {text}
            <span className="text-[var(--accent)]/60">{SEPARATOR}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  const allRoles = MARQUEE_ROWS.flat().join(", ");
  const storedPaused = useSyncExternalStore(
    subscribeToMarqueePreference,
    getMarqueePreference,
    () => false,
  );
  const [sessionPaused, setSessionPaused] = useState(false);
  const isPaused = storedPaused || sessionPaused;

  const togglePause = useCallback(() => {
    const next = !isPaused;
    let persisted = false;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      persisted = true;
    } catch {
      // Storage blocked: fall back to session-only state below.
    }
    setSessionPaused(persisted ? false : next);
    window.dispatchEvent(new StorageEvent("storage", { key: STORAGE_KEY }));
  }, [isPaused]);

  return (
    <div
      data-paused={isPaused ? "true" : "false"}
      className="marquee-container relative z-10 bg-[var(--bg)] border-y border-[var(--border)] py-5 space-y-5 overflow-hidden"
    >
      <span className="sr-only">Skills: {allRoles}</span>

      <button
        type="button"
        onClick={togglePause}
        className="absolute top-1/2 -translate-y-1/2 right-3 z-20 size-11 rounded-full border border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-sm flex items-center justify-center text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--accent)] transition-colors text-xs"
        aria-label={isPaused ? "Play scrolling text" : "Pause scrolling text"}
      >
        {isPaused ? "▶" : "❚❚"}
      </button>

      <MarqueeRow items={MARQUEE_ROWS[0]} reverse={false} />
      <MarqueeRow items={MARQUEE_ROWS[1]} reverse={true} />
    </div>
  );
}
