"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The hero loop. It loads only after hydration, so the still stays the LCP
 * image, and never for reduced motion or Save-Data. Phones in portrait get a
 * portrait cut. A pause control satisfies WCAG 2.2.2 (moving content > 5 s).
 */
export default function HeroVideo({ src, srcPortrait }: { src: string; srcPortrait: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<"off" | "playing" | "paused">("off");

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
      ?.saveData;
    if (reduce.matches || saveData) return;

    const portrait = window.matchMedia("(max-width: 767px) and (orientation: portrait)").matches;
    v.src = portrait ? srcPortrait : src;
    const onPlaying = () => setState("playing");
    v.addEventListener("playing", onPlaying, { once: true });
    v.play().catch(() => setState("off"));

    const onReduce = () => {
      if (reduce.matches) {
        v.pause();
        setState("off");
      }
    };
    reduce.addEventListener("change", onReduce);
    return () => {
      v.removeEventListener("playing", onPlaying);
      reduce.removeEventListener("change", onReduce);
    };
  }, [src, srcPortrait]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setState("playing")).catch(() => {});
    } else {
      v.pause();
      setState("paused");
    }
  };

  return (
    <>
      <video
        ref={ref}
        className="hero-b__video"
        data-state={state}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
      />
      {state !== "off" ? (
        <button
          type="button"
          className="hero-b__toggle"
          onClick={toggle}
          aria-label={state === "playing" ? "Pause the background film" : "Play the background film"}
        >
          {state === "playing" ? (
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M5.5 3.5v11M12.5 3.5v11" stroke="currentColor" strokeWidth="2" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M5.5 3.2v11.6L14.5 9z" fill="currentColor" />
            </svg>
          )}
        </button>
      ) : null}
    </>
  );
}
