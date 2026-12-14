"use client";

import { useEffect, useRef, useState } from "react";
import type { MotionValue } from "motion/react";

const WINDOW_RADIUS = 10;

function frameUrl(i: number) {
  return `/sequence/ezgif-frame-${String(i).padStart(3, "0")}.jpg`;
}

export function useSequenceCanvas(
  frameIndex: MotionValue<number>,
  totalFrames: number,
) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const drawRef = useRef<(index: number) => void>(() => {});
  const [canvasReady, setCanvasReady] = useState(false);

  // Lazily load frames in a sliding window only after user starts scrolling.
  useEffect(() => {
    let cancelled = false;
    const images: (HTMLImageElement | null)[] = Array.from(
      { length: totalFrames },
      () => null,
    );
    imagesRef.current = images;

    const loadFrame = (idx: number) => {
      if (cancelled || idx < 0 || idx >= totalFrames || images[idx]) return;
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        if (cancelled) return;
        drawRef.current(frameIndex.get());
      };
      img.src = frameUrl(idx + 1);
      images[idx] = img;
    };

    const loadWindow = (center: number) => {
      const rounded = Math.max(0, Math.min(totalFrames - 1, Math.round(center)));
      loadFrame(rounded);
      for (let offset = 1; offset <= WINDOW_RADIUS; offset++) {
        loadFrame(rounded + offset);
        loadFrame(rounded - offset);
      }
    };

    let activated = false;
    const activate = () => {
      if (activated || cancelled) return;
      activated = true;
      loadWindow(frameIndex.get());
      let strideIdx = 0;
      const loadKeyframes = () => {
        if (cancelled || strideIdx >= totalFrames) return;
        loadFrame(strideIdx);
        strideIdx += 8;
        window.setTimeout(loadKeyframes, 120);
      };
      window.setTimeout(loadKeyframes, 200);
    };

    const onScroll = () => {
      if (window.scrollY > 8) {
        activate();
      }
    };

    const unsubscribe = frameIndex.on("change", (latest) => {
      if (latest > 0.25) {
        activate();
        loadWindow(latest);
      }
      drawRef.current(latest);
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelled = true;
      unsubscribe();
      window.removeEventListener("scroll", onScroll);
      images.forEach((img) => {
        if (img) {
          img.onload = null;
          img.onerror = null;
        }
      });
    };
  }, [frameIndex, totalFrames]);

  // Draw frame on scroll
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas ? canvas.getContext("2d") : null;
    let lastIndex = -1;

    const draw = (index: number) => {
      if (!canvas || !ctx) return;
      const rounded = Math.max(0, Math.min(totalFrames - 1, Math.round(index)));
      if (rounded === lastIndex) return;

      let img = imagesRef.current[rounded];
      if (!img || !img.complete || img.naturalWidth === 0) {
        for (let d = 1; d <= 16; d++) {
          const prev = imagesRef.current[rounded - d];
          if (prev && prev.complete && prev.naturalWidth > 0) {
            img = prev;
            break;
          }
          const next = imagesRef.current[rounded + d];
          if (next && next.complete && next.naturalWidth > 0) {
            img = next;
            break;
          }
        }
      }
      if (!img || !img.complete || img.naturalWidth === 0) return;

      lastIndex = rounded;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);
      const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const iw = img.naturalWidth * scale;
      const ih = img.naturalHeight * scale;
      const x = (w - iw) / 2;
      const y = (h - ih) / 2;
      ctx.drawImage(img, x, y, iw, ih);
      setCanvasReady(true);
    };

    drawRef.current = draw;
    return () => {
      drawRef.current = () => {};
    };
  }, [totalFrames]);

  // Resize canvas cleanly with capped DPR
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawRef.current(frameIndex.get());
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    return () => window.removeEventListener("resize", resize);
  }, [frameIndex]);

  return { canvasRef, canvasReady };
}
