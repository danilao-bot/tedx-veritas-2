/* eslint-disable @next/next/no-img-element */
"use client";

import * as React from "react";
import { SPEAKERS, Speaker } from "@/data/speakers";

export function clamp(v: number, a: number, b: number): number {
  return Math.min(b, Math.max(a, v));
}

export function stringY(x: number, w: number, y0: number, sag: number): number {
  const t = clamp(x / w, 0, 1);
  return y0 + 4 * sag * t * (1 - t);
}

export function springStep(
  x: number,
  v: number,
  target: number,
  dt: number,
  k = 70
): [number, number] {
  const c = 2 * Math.sqrt(k);
  const nv = v + (k * (target - x) - c * v) * dt;
  return [x + nv * dt, nv];
}

export function swingStep(
  a: number,
  w: number,
  lineVel: number,
  dt: number,
  gain: number
): [number, number] {
  const nw = w + (-38 * a - 4.2 * w + lineVel * 0.0034 * gain) * dt;
  return [clamp(a + nw * dt, -0.6, 0.6), nw];
}

export function nearestAt(off: number, spacing: number, n: number): number {
  return clamp(Math.round(off / spacing), 0, Math.max(0, n - 1));
}

export function pad2(n: number): string {
  return n < 10 ? "0" + n : String(n);
}

function getInitials(name: string): string {
  if (!name || name === "Speaker Name TBA") return "TBA";
  return name
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function SpeakersCarousel() {
  const slides = SPEAKERS;
  const n = slides.length;
  const cardWidth = 300;
  const sag = 46;
  const swing = 1;
  const autoplay = 5500;

  const [active, setActive] = React.useState(0);
  const [dragging, setDragging] = React.useState(false);
  const [size, setSize] = React.useState({ w: 1200, h: 800, cw: cardWidth });
  const [isHovered, setIsHovered] = React.useState(false);
  const [isFocused, setIsFocused] = React.useState(false);

  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const pathRef = React.useRef<SVGPathElement | null>(null);
  const cards = React.useRef<(HTMLDivElement | null)[]>([]);
  const sim = React.useRef({
    off: 0,
    vel: 0,
    target: 0,
    a: [] as number[],
    w: [] as number[],
  });
  const drag = React.useRef<null | {
    x: number;
    off: number;
    lx: number;
    lt: number;
    v: number;
    moved: boolean;
  }>(null);
  const lastTouch = React.useRef(0);
  const activeRef = React.useRef(0);

  const spacing = size.cw * 1.08;

  const goTo = React.useCallback(
    (i: number) => {
      sim.current.target = clamp(i, 0, n - 1) * spacing;
    },
    [n, spacing]
  );

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const ro = new ResizeObserver(() => {
      const r = root.getBoundingClientRect();
      const cw = Math.round(
        Math.max(160, Math.min(cardWidth, r.width * 0.44, r.height * 0.44))
      );
      setSize({ w: r.width, h: r.height, cw });
    });
    ro.observe(root);
    return () => ro.disconnect();
  }, [cardWidth]);

  React.useEffect(() => {
    sim.current.target = activeRef.current * spacing;
    sim.current.off = activeRef.current * spacing;
  }, [spacing]);

  // Physics animation loop
  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let visible = true;
    let raf = 0;
    let prev = performance.now();
    const S = sim.current;

    const frame = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(0.033, (now - prev) / 1000);
      prev = now;
      const { w, h, cw } = size;
      const y0 = Math.max(50, h * 0.22);
      const d = drag.current;
      let lineVel: number;

      if (d && d.moved) {
        lineVel = d.v * 1000;
      } else {
        const before = S.off;
        [S.off, S.vel] = springStep(S.off, S.vel, S.target, dt);
        lineVel = -(S.off - before) / Math.max(dt, 1e-3);
      }

      const g = reduce ? 0 : swing;
      const near = nearestAt(S.off, spacing, n);

      for (let i = 0; i < n; i++) {
        const el = cards.current[i];
        if (!el) continue;
        const x = w / 2 + i * spacing - S.off;
        if (x < -cw * 1.5 || x > w + cw * 1.5) {
          el.style.visibility = "hidden";
          continue;
        }
        el.style.visibility = "visible";
        let a = S.a[i] || 0;
        let av = S.w[i] || 0;
        [a, av] = swingStep(a, av, lineVel, dt, g);
        if (g) a += Math.sin(now / 1300 + i * 1.7) * 0.0009 * g;
        S.a[i] = a;
        S.w[i] = av;
        const y = stringY(x, w, y0, sag) - 6;
        el.style.transform = `translate(${(x - cw / 2).toFixed(1)}px,${y.toFixed(
          1
        )}px) rotate(${a.toFixed(4)}rad)`;
        el.style.zIndex = String(i === near ? n + 1 : n - Math.abs(i - near));
      }

      pathRef.current?.setAttribute(
        "d",
        `M0 ${y0} Q${w / 2} ${y0 + 2 * sag} ${w} ${y0}`
      );

      if (near !== activeRef.current) {
        activeRef.current = near;
        setActive(near);
      }
      raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) {
        prev = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(root);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [size, spacing, n, sag, swing]);

  // Autoplay 5500ms, paused on hover or focus
  React.useEffect(() => {
    if (!autoplay || n < 2) return;
    const timer = window.setInterval(() => {
      if (
        document.hidden ||
        drag.current ||
        isHovered ||
        isFocused ||
        performance.now() - lastTouch.current < autoplay
      ) {
        return;
      }
      goTo(activeRef.current >= n - 1 ? 0 : activeRef.current + 1);
    }, autoplay);
    return () => window.clearInterval(timer);
  }, [autoplay, n, goTo, isHovered, isFocused]);

  const onDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest(".pl-bar")) return;
    lastTouch.current = performance.now();
    drag.current = {
      x: e.clientX,
      off: sim.current.off,
      lx: e.clientX,
      lt: e.timeStamp,
      v: 0,
      moved: false,
    };
  };

  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true;
      setDragging(true);
      rootRef.current?.setPointerCapture(e.pointerId);
    }
    if (!d.moved) return;
    const dt = Math.max(1, e.timeStamp - d.lt);
    d.v = 0.7 * ((e.clientX - d.lx) / dt) + 0.3 * d.v;
    d.lx = e.clientX;
    d.lt = e.timeStamp;
    const max = (n - 1) * spacing;
    let off = d.off - dx;
    if (off < 0) off *= 0.35;
    if (off > max) off = max + (off - max) * 0.35;
    sim.current.off = off;
  };

  const onUp = (e: React.PointerEvent) => {
    const d = drag.current;
    drag.current = null;
    lastTouch.current = performance.now();
    if (!d) return;
    if (d.moved) {
      setDragging(false);
      sim.current.vel = -d.v * 1000;
      goTo(nearestAt(sim.current.off - d.v * 180, spacing, n));
      return;
    }
    const card = (e.target as HTMLElement).closest("[data-i]");
    if (card) goTo(Number(card.getAttribute("data-i")));
  };

  const step = (dir: number) => {
    lastTouch.current = performance.now();
    goTo(clamp(activeRef.current + dir, 0, n - 1));
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
    else return;
    e.preventDefault();
  };

  const currentSpeaker: Speaker = slides[active] || slides[0];

  return (
    <section id="speakers" className="relative w-full bg-black">
      <div
        ref={rootRef}
        className="pl-root h-[85svh] md:h-[100svh]"
        style={{
          ["--pl-cw" as string]: `${size.cw}px`,
        }}
        data-drag={dragging ? "1" : "0"}
        role="region"
        aria-roledescription="carousel"
        aria-label="TEDxVeritasUniversity Speakers Carousel"
        tabIndex={0}
        onKeyDown={onKey}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      >
        {/* Section Header */}
        <div className="absolute top-8 left-6 md:left-12 z-20 pointer-events-none">
          <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-400">
            TEDxVeritasUniversity 2.0
          </p>
          <h2 className="text-3xl md:text-5xl font-black font-heading tracking-tight text-[#F2EFE9] uppercase mt-1">
            Speakers
          </h2>
        </div>

        {/* Sagging Red String */}
        <svg className="pl-string" aria-hidden="true">
          <path
            ref={pathRef}
            fill="none"
            stroke="var(--tedx-red)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>

        {/* Polaroids */}
        {slides.map((sp, i) => (
          <div
            key={i}
            className="pl-card"
            data-i={i}
            data-on={i === active ? "1" : "0"}
            ref={(el) => void (cards.current[i] = el)}
            aria-hidden={i === active ? undefined : true}
          >
            <div className="pl-print">
              <div className="pl-shot">
                {sp.image ? (
                  <>
                    <img
                      src={sp.image}
                      alt={sp.name}
                      draggable={false}
                    />
                    <div className="pl-red-tint" />
                  </>
                ) : (
                  <div className="pl-placeholder-initials">
                    {getInitials(sp.name)}
                  </div>
                )}
              </div>
              <div className="pl-note">{sp.name}</div>
            </div>
            {/* Red Peg */}
            <div className="pl-peg" />
          </div>
        ))}

        {/* Bottom Bar: Talk topic */}
        <div className="pl-bar">
          <div className="pl-cap" key={active} aria-hidden="true">
            <span className="pl-title">{currentSpeaker.topic}</span>
          </div>

          <span className="pl-count" aria-hidden="true">
            <b>{pad2(active + 1)}</b> / {pad2(n)}
          </span>

          <button
            type="button"
            className="pl-btn"
            aria-label="Previous speaker"
            onClick={() => step(-1)}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M10 3 5 8l5 5" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>

          <button
            type="button"
            className="pl-btn"
            aria-label="Next speaker"
            onClick={() => step(1)}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>
        </div>

        <div className="pl-sr" aria-live="polite">
          {`Speaker ${active + 1} of ${n}: ${currentSpeaker.name}, ${currentSpeaker.topic}`}
        </div>
      </div>
    </section>
  );
}
