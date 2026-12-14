"use client";
import { useEffect, useState } from "react";

interface PreloaderProps {
  onComplete?: () => void;
}

/**
 * Non-blocking lightweight page-ready bar.
 * Replaces the former 2.2s full-screen blocking preloader so LCP paints
 * immediately while still firing `onComplete` cleanly on mount.
 */
export default function Preloader({ onComplete }: PreloaderProps) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    onComplete?.();
    const timer = window.setTimeout(() => setDone(true), 600);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[9000] h-0.5 pointer-events-none"
    >
      <div className="h-full w-full bg-[var(--accent)] preloader-sweep motion-reduce:hidden" />
    </div>
  );
}
