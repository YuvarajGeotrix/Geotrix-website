"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

// Set to 376 for 24fps or 188 for 12fps
const TOTAL_FRAMES = 188;
const MAX_CONCURRENT_FETCHES = 4;
const LERP_FACTOR = 0.14;
// Remove "/Geotrix-website" if deploying to a custom domain
const BASE_PATH = process.env.NODE_ENV === "production" ? "/Geotrix-website" : "";

function getFrameSrc(index: number): string {
  const frameNumber = Math.min(Math.max(index + 1, 1), TOTAL_FRAMES);
  return `${BASE_PATH}/frames/frame_${String(frameNumber).padStart(4, "0")}.webp`;
}

function buildKeyframeOrder(total: number): {
  pass1: number[];
  rest: number[];
} {
  const pass1: number[] = [];
  const pass2: number[] = [];
  const pass3: number[] = [];

  for (let i = 0; i < total; i++) {
    if (i % 8 === 0) {
      pass1.push(i);
    } else if (i % 2 === 0) {
      pass2.push(i);
    } else {
      pass3.push(i);
    }
  }

  return { pass1, rest: [...pass2, ...pass3] };
}

export function HeroSection() {
  const [reducedMotion, setReducedMotion] = useState(false);

  const containerRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const bitmapsRef = useRef<(ImageBitmap | null)[]>(
    Array.from({ length: TOTAL_FRAMES }, () => null)
  );
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const currentFrameRef = useRef(0);
  const drawnFrameRef = useRef(-1);
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    let isCancelled = false;
    const abortController = new AbortController();
    let idleHandle: number | null = null;
    let timeoutHandle: ReturnType<typeof setTimeout> | null = null;
    let onWindowLoad: (() => void) | null = null;
    const bitmaps = bitmapsRef.current;

    const drawFrame = (targetIndex: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx || canvas.width === 0 || canvas.height === 0) return;

      let bitmap = bitmaps[targetIndex];
      if (!bitmap) {
        // Nearest-neighbor search so fast scrubbing never blanks out
        for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
          const prev = targetIndex - offset;
          if (prev >= 0 && bitmaps[prev]) {
            bitmap = bitmaps[prev];
            break;
          }
          const next = targetIndex + offset;
          if (next < TOTAL_FRAMES && bitmaps[next]) {
            bitmap = bitmaps[next];
            break;
          }
        }
      }

      if (!bitmap) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = bitmap.width || 1440;
      const ih = bitmap.height || 810;
      const canvasRatio = cw / ch;
      const imageRatio = iw / ih;

      let drawWidth = cw;
      let drawHeight = ch;
      let offsetX = 0;
      let offsetY = 0;

      if (canvasRatio > imageRatio) {
        drawWidth = cw;
        drawHeight = cw / imageRatio;
        offsetY = (ch - drawHeight) / 2;
      } else {
        drawHeight = ch;
        drawWidth = ch * imageRatio;
        offsetX = (cw - drawWidth) / 2;
      }

      ctx.drawImage(bitmap, offsetX, offsetY, drawWidth, drawHeight);
      drawnFrameRef.current = targetIndex;
    };

    const tick = () => {
      rafIdRef.current = null;
      if (isCancelled) return;

      const target = targetProgressRef.current;
      const current = currentProgressRef.current;
      const delta = target - current;

      const nextProgress =
        Math.abs(delta) < 0.0004 ? target : current + delta * LERP_FACTOR;

      currentProgressRef.current = nextProgress;

      const targetFrame = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(nextProgress * (TOTAL_FRAMES - 1)))
      );

      currentFrameRef.current = targetFrame;

      if (drawnFrameRef.current !== targetFrame) {
        drawFrame(targetFrame);
      }

      if (Math.abs(target - nextProgress) >= 0.0004) {
        rafIdRef.current = window.requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (rafIdRef.current === null && !isCancelled) {
        rafIdRef.current = window.requestAnimationFrame(tick);
      }
    };

    const syncScrollTarget = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrollableDistance = Math.max(1, rect.height - window.innerHeight);
      const rawProgress = -rect.top / scrollableDistance;
      targetProgressRef.current = Math.min(Math.max(rawProgress, 0), 1);
      scheduleTick();
    };

    const syncCanvasSize = () => {
      const stage = stageRef.current;
      const canvas = canvasRef.current;
      if (!stage || !canvas) return;

      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextWidth = Math.max(1, Math.round(rect.width * dpr));
      const nextHeight = Math.max(1, Math.round(rect.height * dpr));

      if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
        canvas.width = nextWidth;
        canvas.height = nextHeight;
      }

      drawFrame(currentFrameRef.current);
    };

    const fetchAndDecodeFrame = async (index: number) => {
      if (isCancelled || bitmaps[index]) return;
      try {
        const response = await fetch(getFrameSrc(index), {
          signal: abortController.signal,
        });
        if (!response.ok) return;
        const blob = await response.blob();
        if (isCancelled) return;
        const bitmap = await createImageBitmap(blob);
        if (isCancelled) {
          bitmap.close();
          return;
        }
        bitmaps[index] = bitmap;
        if (index === 0 || index === currentFrameRef.current) {
          drawFrame(currentFrameRef.current);
        }
      } catch {
        // Ignore aborted fetches on unmount
      }
    };

    const runQueue = async (indices: number[]) => {
      let cursor = 0;
      const worker = async () => {
        while (!isCancelled && cursor < indices.length) {
          const nextIdx = indices[cursor++];
          await fetchAndDecodeFrame(nextIdx);
        }
      };
      await Promise.all(
        Array.from(
          { length: Math.min(MAX_CONCURRENT_FETCHES, indices.length) },
          () => worker()
        )
      );
    };

    const { pass1, rest } = buildKeyframeOrder(TOTAL_FRAMES);

    const scheduleIdleBackgroundLoad = () => {
      if (isCancelled || rest.length === 0) return;
      const startRest = () => {
        if (!isCancelled) void runQueue(rest);
      };

      if ("requestIdleCallback" in window) {
        idleHandle = window.requestIdleCallback(startRest, { timeout: 600 });
      } else {
        timeoutHandle = setTimeout(startRest, 100);
      }
    };

    // 1. Load sparse keyframe skeleton (every 8th frame across 0..100%)
    void runQueue(pass1).then(() => {
      if (isCancelled || rest.length === 0) return;

      // 2. Defer remaining frames until initial page load is complete
      if (document.readyState === "complete") {
        scheduleIdleBackgroundLoad();
      } else {
        onWindowLoad = () => {
          scheduleIdleBackgroundLoad();
        };
        window.addEventListener("load", onWindowLoad, { once: true });
      }
    });

    const resizeObserver = new ResizeObserver(() => {
      if (!isCancelled) syncCanvasSize();
    });
    if (stageRef.current) {
      resizeObserver.observe(stageRef.current);
    }

    syncCanvasSize();
    syncScrollTarget();
    currentProgressRef.current = targetProgressRef.current;
    window.addEventListener("scroll", syncScrollTarget, { passive: true });

    return () => {
      isCancelled = true;
      abortController.abort();
      window.removeEventListener("scroll", syncScrollTarget);
      if (onWindowLoad) {
        window.removeEventListener("load", onWindowLoad);
      }
      resizeObserver.disconnect();
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      if (idleHandle !== null && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle !== null) {
        clearTimeout(timeoutHandle);
      }
      for (let i = 0; i < bitmaps.length; i++) {
        bitmaps[i]?.close();
        bitmaps[i] = null;
      }
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <section
        id="top"
        className="relative min-h-[85vh] w-full overflow-hidden border-b border-[#E2E6EA] bg-slate-950"
      >
        <img
          src={`${BASE_PATH}/frames/frame_0001.webp`}
          alt="Geotrix architectural glass building facade"
          sizes="100vw"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-slate-950/75 via-slate-950/35 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent"
          aria-hidden="true"
        />
        <HeroOverlayContent />
      </section>
    );
  }

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative h-[250vh] border-b border-[#E2E6EA] bg-slate-950 lg:h-[350vh]"
    >
      <div
        ref={stageRef}
        className="sticky top-0 h-[100dvh] w-full overflow-hidden"
      >
        {/* Priority static fallback frame_0001.webp for zero blank flash */}
        <img
          src={`${BASE_PATH}/frames/frame_0001.webp`}
          alt="Geotrix architectural glass building facade"
          sizes="100vw"
          fetchPriority="high"
          className="absolute inset-0 z-0 h-full w-full object-cover"
        />

        {/* Scroll-scrubbed 60fps HTML5 canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        />

        {/* Dual directional scrims for crisp contrast across lighting phases */}
        <div
          className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-r from-slate-950/75 via-slate-950/35 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent"
          aria-hidden="true"
        />

        <HeroOverlayContent />
      </div>
    </section>
  );
}

function HeroOverlayContent() {
  return (
    <div className="relative z-30 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-6 pb-10 pt-24 sm:px-10 lg:px-12 lg:pb-14">
      <div className="max-w-2xl">
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7fb1e0]">
          BUILDING ENVELOPE SOLUTIONS
        </p>
        <h1 className="mt-4 text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-white">
          Engineering Facades. Elevating Architecture.
        </h1>
        <p className="mt-5 max-w-[62ch] text-base leading-[1.65] text-white/90 sm:text-lg">
          Delivering integrated building envelope solutions through engineering
          excellence, advanced manufacturing, and precision execution.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="#expertise"
            className="inline-flex items-center justify-center rounded-[2px] bg-[#386A9B] px-6 py-3.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#2d5780]"
          >
            Explore Our Expertise
          </Link>
          <Link
            href="#contact"
            className="inline-flex items-center justify-center rounded-[2px] border border-white/65 bg-slate-950/30 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white hover:text-[#41464D]"
          >
            Discuss Your Project
          </Link>
        </div>
      </div>

      {/* Bottom Micro-Footer */}
      <div className="mt-8 border-t border-white/20 pt-4">
        <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-white/75">
          ENGINEERING EXCELLENCE SINCE 2011
        </p>
      </div>
    </div>
  );
}
