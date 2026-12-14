"use client";

import { useEffect, useSyncExternalStore } from "react";

const CURSOR_PREFERENCE_EVENT = "cursor-preference-change";
const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

function subscribeToCursorPreference(onChange: () => void) {
  window.addEventListener(CURSOR_PREFERENCE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CURSOR_PREFERENCE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getCursorEnabled() {
  try {
    return localStorage.getItem("cursor-opt-out") !== "true";
  } catch {
    return false;
  }
}

function subscribeToFinePointer(onChange: () => void) {
  const mq = window.matchMedia(FINE_POINTER_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getFinePointer() {
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

export default function CursorToggle() {
  const enabled = useSyncExternalStore(
    subscribeToCursorPreference,
    getCursorEnabled,
    () => true,
  );
  const hasFinePointer = useSyncExternalStore(
    subscribeToFinePointer,
    getFinePointer,
    () => false,
  );

  useEffect(() => {
    if (hasFinePointer && enabled) {
      document.documentElement.setAttribute("data-cursor", "custom");
    } else {
      document.documentElement.removeAttribute("data-cursor");
    }
  }, [enabled, hasFinePointer]);

  if (!hasFinePointer) return null;

  const toggle = () => {
    const next = !enabled;
    try {
      localStorage.setItem("cursor-opt-out", next ? "false" : "true");
    } catch {
      // Storage blocked: preference won't persist, still apply for this session.
    }
    window.dispatchEvent(new Event(CURSOR_PREFERENCE_EVENT));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? "Disable custom cursor" : "Enable custom cursor"}
      className="fixed bottom-4 right-4 z-[9998] size-11 flex items-center justify-center rounded-full bg-[var(--fg)] text-[var(--bg)] opacity-40 hover:opacity-100 active:scale-95 transition-[opacity,transform] duration-200"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m3 3 7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/>
      </svg>
    </button>
  );
}
