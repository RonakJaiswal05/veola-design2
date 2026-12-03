"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { buildThread, GREY, TEAL, TEAL_DARK, THREAD_W, type ThreadStops } from "@/lib/thread";

/**
 * Concept B's signature: a single thin thread down the left edge of the home
 * page, spun as the visitor scrolls. It is drawn up to a reading line 62% down
 * the viewport; the rest waits as a faint guide. With reduced motion it is
 * simply drawn complete. Decorative only: hidden from assistive technology.
 *
 * Place it as the first child of a `position: relative` wrapper that contains
 * elements marked data-chapter="mill" and data-chapter="yarn".
 */
export default function Thread() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState<{ h: number; stops: ThreadStops } | null>(null);

  // Measure the journey and where the mill and yarn chapters begin.
  useEffect(() => {
    const host = hostRef.current;
    const root = host?.parentElement;
    if (!host || !root) return;
    const measure = () => {
      const top = root.getBoundingClientRect().top;
      const at = (name: string, fallback: number) => {
        const el = root.querySelector<HTMLElement>(`[data-chapter="${name}"]`);
        return el ? el.getBoundingClientRect().top - top : fallback;
      };
      const h = Math.round(root.offsetHeight);
      const loose = Math.round(at("mill", h * 0.35));
      const spun = Math.round(at("yarn", h * 0.65));
      setLayout((prev) =>
        prev && prev.h === h && prev.stops.loose === loose && prev.stops.spun === spun
          ? prev
          : { h, stops: { loose, spun } },
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

  const geo = useMemo(() => (layout ? buildThread(layout.h, layout.stops) : null), [layout]);

  // Scroll link: one CSS variable, updated at most once per frame.
  useEffect(() => {
    const host = hostRef.current;
    if (!host || !geo) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      if (reduce.matches) {
        host.style.setProperty("--drawn", "100%");
        return;
      }
      const r = host.getBoundingClientRect();
      const drawn = Math.max(0, Math.min(r.height, window.innerHeight * 0.62 - r.top));
      host.style.setProperty("--drawn", `${Math.round(drawn)}px`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    reduce.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      reduce.removeEventListener("change", update);
    };
  }, [geo]);

  const art = (live: boolean) =>
    geo ? (
      <svg
        className={live ? "thread__live" : "thread__ghost"}
        viewBox={`0 0 ${THREAD_W} ${geo.height}`}
        preserveAspectRatio="none"
        focusable="false"
      >
        <defs>
          <linearGradient
            id={live ? "thread-core" : "thread-core-ghost"}
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1={geo.stops.loose}
            x2="0"
            y2={geo.stops.spun}
          >
            <stop offset="0" stopColor={GREY} stopOpacity="0" />
            <stop offset="0.35" stopColor={GREY} />
            <stop offset="1" stopColor={TEAL} />
          </linearGradient>
        </defs>
        <path d={geo.strands} fill="none" stroke={GREY} strokeWidth="0.9" strokeOpacity="0.75" />
        <path
          d={geo.fibres}
          fill="none"
          stroke={GREY}
          strokeWidth="0.7"
          strokeOpacity="0.6"
          strokeLinecap="round"
        />
        <path d={geo.core} fill={`url(#${live ? "thread-core" : "thread-core-ghost"})`} />
        <path d={geo.twist} stroke={TEAL_DARK} strokeWidth="0.9" />
      </svg>
    ) : null;

  return (
    <div ref={hostRef} className="thread" aria-hidden="true">
      {art(false)}
      {art(true)}
    </div>
  );
}
