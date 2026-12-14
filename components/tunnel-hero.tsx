/* eslint-disable @next/next/no-img-element */
"use client";

import * as React from "react";

const IMAGES = [
  { src: "/past-event/01.jpg", title: "TEDx Moment I" },
  { src: "/past-event/02.jpg", title: "TEDx Moment II" },
  { src: "/past-event/03.jpg", title: "TEDx Moment III" },
  { src: "/past-event/04.jpg", title: "TEDx Moment IV" },
  { src: "/past-event/05.jpg", title: "TEDx Moment V" },
  { src: "/past-event/06.jpg", title: "TEDx Moment VI" },
  { src: "/past-event/07.jpg", title: "TEDx Moment VII" },
  { src: "/past-event/08.jpg", title: "TEDx Moment VIII" },
  { src: "/past-event/09.jpg", title: "TEDx Moment IX" },
];

interface TunnelCardData {
  item: { src: string; title: string };
  angleCos: number;
  angleSin: number;
  radiusFactorX: number;
  radiusFactorY: number;
  rotationZ: number;
  index: number;
  numStr: string;
}

const TUNNEL_CARDS: TunnelCardData[] = IMAGES.map((item, i) => {
  const goldenAngle = i * 137.5 * (Math.PI / 180);
  const radiusFactorX = 0.32 + (i % 3) * 0.08;
  const radiusFactorY = 0.30 + (i % 2) * 0.09;
  return {
    item,
    angleCos: Math.cos(goldenAngle),
    angleSin: Math.sin(goldenAngle),
    radiusFactorX,
    radiusFactorY,
    rotationZ: (i % 2 === 0 ? 1 : -1) * (3 + (i % 5) * 2),
    index: i,
    numStr: String(i + 1).padStart(2, "0"),
  };
});

interface HeroDot {
  angle: number;
  baseDist: number;
  size: number;
  speed: number;
  spawnP: number;
  isRed: boolean;
  driftPhase: number;
}

const HERO_DOTS: HeroDot[] = Array.from({ length: 72 }, (_, i) => {
  const angle = i * 137.5 * (Math.PI / 180);
  // Keep the center typography zone clear (baseDist >= 0.36)
  const baseDist = 0.36 + Math.sqrt((i + 1) / 72) * 0.60;
  // Fine, delicate particle sizing (1.2px - 2.4px)
  const size = 1.2 + (i % 3) * 0.5;
  const speed = 0.75 + (i % 3) * 0.25;
  const spawnP = (i / 72) * 0.50;
  const isRed = i % 14 === 0;
  const driftPhase = (i * 1.618) % (Math.PI * 2);
  return { angle, baseDist, size, speed, spawnP, isRed, driftPhase };
});

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * Math.max(0, Math.min(1, t));
}

export function TunnelHero() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const cardElementsRef = React.useRef<(HTMLDivElement | null)[]>([]);
  const dotsCanvasRef = React.useRef<HTMLCanvasElement>(null);
  const titleRef = React.useRef<HTMLDivElement>(null);
  const riftRef = React.useRef<HTMLDivElement>(null);
  const riftQuoteRef = React.useRef<HTMLDivElement>(null);
  const riftRingRef = React.useRef<HTMLDivElement>(null);
  const ringsRef = React.useRef<HTMLDivElement>(null);

  const targetProgressRef = React.useRef(0);
  const currentProgressRef = React.useRef(0);
  const mouseRef = React.useRef({ x: 0, y: 0, sx: 0, sy: 0 });
  const rafRef = React.useRef<number>(0);

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const scrollableDist = containerRef.current.offsetHeight - window.innerHeight;
      if (scrollableDist <= 0) return;
      const p = clamp(-rect.top / scrollableDist, 0, 1);
      targetProgressRef.current = p;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    const loop = () => {
      // Smooth interpolation for silky 60fps/120fps motion
      const targetP = targetProgressRef.current;
      currentProgressRef.current += (targetP - currentProgressRef.current) * 0.12;
      const p = currentProgressRef.current;

      const m = mouseRef.current;
      m.sx += (m.x - m.sx) * 0.08;
      m.sy += (m.y - m.sy) * 0.08;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isMobile = vw < 768;
      const totalCards = isMobile ? 7 : 9;

      // 1. Center Title — positioned at the back with ~40% opacity
      if (titleRef.current) {
        const baseOpacity = 0.4;
        const titleOpacity = p < 0.12 ? baseOpacity : p < 0.45 ? lerp(baseOpacity, 0, (p - 0.12) / 0.33) : 0;
        const titleScale = lerp(1, 1.15, p);
        titleRef.current.style.opacity = String(titleOpacity.toFixed(3));
        titleRef.current.style.transform = `scale(${titleScale.toFixed(3)}) translateY(${(-p * 35).toFixed(1)}px)`;
      }

      // 2. Depth rings opacity
      if (ringsRef.current) {
        ringsRef.current.style.opacity = String(lerp(0.12, 0.01, p).toFixed(3));
      }

      // 2b. Dynamic Converging Black Dots
      const dotsCanvas = dotsCanvasRef.current;
      if (dotsCanvas) {
        if (dotsCanvas.width !== vw || dotsCanvas.height !== vh) {
          dotsCanvas.width = vw;
          dotsCanvas.height = vh;
        }
        const dctx = dotsCanvas.getContext("2d");
        if (dctx) {
          dctx.clearRect(0, 0, vw, vh);

          // As rift opens (p >= 0.76), dots fade smoothly into the black circle
          const dotsFade = p > 0.76 ? clamp(1 - (p - 0.76) / 0.12, 0, 1) : 1;

          if (dotsFade > 0) {
            // Subtle, calm mouse parallax (reduced from aggressive 16px to gentle 5px)
            const centerX = vw / 2 + (isMobile ? 0 : m.sx * 5);
            const centerY = vh / 2 + (isMobile ? 0 : m.sy * 5);
            const maxRadiusX = vw * 0.52;
            const maxRadiusY = vh * 0.48;
            const now = performance.now();

            for (let i = 0; i < HERO_DOTS.length; i++) {
              const dot = HERO_DOTS[i];
              // On scroll, density increases as more dots fade in
              if (p < dot.spawnP && i > 28) continue;

              const appearAlpha = i <= 28 ? 1 : clamp((p - dot.spawnP) / 0.12, 0, 1);
              // Converge inward toward center to form the black circular rift
              const convergeFactor = clamp(p * 1.15 * dot.speed, 0, 0.94);
              const currentDist = dot.baseDist * (1 - convergeFactor);

              // Gentle ambient micro-float so dots feel organic and calm when stagnant
              const driftX = Math.sin(now * 0.0006 + dot.driftPhase) * 1.2;
              const driftY = Math.cos(now * 0.0007 + dot.driftPhase) * 1.2;

              const x = centerX + Math.cos(dot.angle) * currentDist * maxRadiusX + driftX;
              const y = centerY + Math.sin(dot.angle) * currentDist * maxRadiusY + driftY;

              // Refined delicate opacity: 0.20 when stagnant, darkening on scroll convergence
              const alpha = (0.20 + p * 0.45) * appearAlpha * dotsFade;
              const dotSize = dot.size * (1 + p * 0.25);

              dctx.fillStyle = dot.isRed
                ? `rgba(230, 43, 30, ${alpha.toFixed(2)})`
                : `rgba(0, 0, 0, ${alpha.toFixed(2)})`;

              dctx.beginPath();
              dctx.arc(x, y, dotSize, 0, Math.PI * 2);
              dctx.fill();
            }
          }
        }
      }

      // 3. 3D Flying Cards
      for (let i = 0; i < TUNNEL_CARDS.length; i++) {
        const el = cardElementsRef.current[i];
        if (!el) continue;

        if (i >= totalCards) {
          el.style.display = "none";
          continue;
        }
        el.style.display = "block";

        const card = TUNNEL_CARDS[i];

        // Staggered flight: card 0 starts closest, card 8 starts farthest
        // At progress 0, cards are already beautifully arranged in depth!
        const cardFlightStart = 0.0 + i * 0.045;
        const cardFlightEnd = Math.min(0.82, cardFlightStart + 0.42);
        const cardP = clamp((p - cardFlightStart) / (cardFlightEnd - cardFlightStart), 0, 1);

        // Z depth: from deep background (-1000px) past the camera (+450px)
        const initialDepth = -600 - (8 - i) * 120; // At p=0, nicely layered
        const z = lerp(initialDepth, 480, cardP);

        // Scale: from distant (0.4) to close-up (1.6)
        const scale = lerp(0.45, 1.6, cardP);

        // Radial expansion: keep the center void open!
        const spreadMultiplier = lerp(0.5, 1.6, cardP);
        const spreadX = (isMobile ? vw * 0.40 : vw * 0.34) * spreadMultiplier;
        const spreadY = (isMobile ? vh * 0.32 : vh * 0.28) * spreadMultiplier;

        let posX = card.angleCos * card.radiusFactorX * spreadX;
        let posY = card.angleSin * card.radiusFactorY * spreadY;

        // Mouse Parallax on desktop
        if (!isMobile) {
          const parallaxFactor = (i % 2 === 0 ? 1 : -1) * (14 + i * 2);
          posX += m.sx * parallaxFactor;
          posY += m.sy * parallaxFactor * 0.65;
        }

        // Opacity: visible at start, stays solid during flight, fades out as it zooms past viewport
        let opacity = 1;
        if (cardP > 0.82) {
          opacity = lerp(1, 0, (cardP - 0.82) / 0.18);
        } else if (p > 0.78) {
          // Fade cards as the rift opens
          opacity = lerp(1, 0, (p - 0.78) / 0.12);
        }

        const rotZ = card.rotationZ;

        el.style.transform = `translate(-50%, -50%) translate3d(${posX.toFixed(1)}px, ${posY.toFixed(1)}px, ${z.toFixed(0)}px) rotate(${rotZ}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = String(opacity.toFixed(3));
        el.style.zIndex = String(Math.round(z + 1500));
      }

      // 4. THE RIFT: expanding circle
      if (riftRef.current) {
        if (p < 0.76) {
          riftRef.current.style.display = "none";
        } else {
          riftRef.current.style.display = "flex";
          const riftP = clamp((p - 0.76) / 0.22, 0, 1);
          const circleRadius = riftP * 145; // circle radius %
          riftRef.current.style.clipPath = `circle(${circleRadius.toFixed(1)}% at 50% 50%)`;

          if (riftQuoteRef.current) {
            const quoteP = clamp((p - 0.84) / 0.12, 0, 1);
            riftQuoteRef.current.style.opacity = String(quoteP.toFixed(3));
          }

          if (riftRingRef.current) {
            const ringP = clamp((p - 0.76) / 0.22, 0, 1);
            const ringSize = ringP * 210;
            const ringOpacity = ringP > 0.05 && ringP < 0.95 ? Math.min(1, ringP * 3) : 0;
            riftRingRef.current.style.width = `${ringSize.toFixed(1)}vw`;
            riftRingRef.current.style.height = `${ringSize.toFixed(1)}vw`;
            riftRingRef.current.style.opacity = String(ringOpacity.toFixed(3));
          }
        }
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative bg-[#F2EFE9] text-black select-none"
      style={{ height: "350vh" }}
      id="hero"
    >
      {/* Sticky 100svh Viewport Stage */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-center">
        {/* Subtle Background Dot Grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            opacity: 0.35,
            backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.12) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
          aria-hidden="true"
        />

        {/* Concentric Depth Rings */}
        <div
          ref={ringsRef}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ opacity: 0.12 }}
          aria-hidden="true"
        >
          {[220, 440, 680, 980, 1360].map((size, i) => (
            <div
              key={i}
              className="absolute border border-black/70 rounded-full"
              style={{ width: size, height: size }}
            />
          ))}
        </div>

        {/* Dynamic Converging Black Dots Layer */}
        <canvas
          ref={dotsCanvasRef}
          className="absolute inset-0 pointer-events-none z-[4]"
          aria-hidden="true"
        />

        {/* Center Title — BEHIND cards in z-space, ~40% opacity */}
        <div
          ref={titleRef}
          className="absolute inset-0 z-[5] flex items-center justify-center text-center px-4 pointer-events-none"
          style={{ opacity: 0.4 }}
        >
          <div className="max-w-4xl">
            <p
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: 12,
                textTransform: "uppercase",
                letterSpacing: "0.22em",
                color: "#888",
                marginBottom: 8,
              }}
            >
              TEDxVeritasUniversity 2.0
            </p>
            <h1
              style={{
                fontFamily: "var(--font-heading), 'Helvetica Neue', Helvetica, Arial, sans-serif",
                fontWeight: 900,
                fontSize: "clamp(2.8rem, 8.5vw, 8rem)",
                lineHeight: 1.05,
                color: "#000000",
                textTransform: "uppercase",
                whiteSpace: "pre-wrap",
              }}
            >
              <div style={{ whiteSpace: "nowrap" }}>
                {"H\u00A0I\u00A0D\u00A0D\u00A0E\u00A0N"}
              </div>
              <div style={{ whiteSpace: "nowrap", letterSpacing: "0.15em" }}>
                {"G\u00A0\u00A0\u00A0A\u00A0\u00A0\u00A0P\u00A0\u00A0\u00A0S"}
              </div>
            </h1>
            <div
              className="mt-5 flex items-center justify-center gap-2"
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: 11,
                color: "#999",
              }}
            >
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--tedx-red)]" />
              <span>Scroll to look closer</span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--tedx-red)]" />
            </div>
          </div>
        </div>

        {/* 3D Flying Cards Container — IN FRONT of title (higher z-index) */}
        <div
          className="absolute inset-0 z-[10] flex items-center justify-center pointer-events-none"
          style={{ perspective: "1100px", perspectiveOrigin: "50% 50%" }}
        >
          <div
            className="relative"
            style={{ transformStyle: "preserve-3d", width: 0, height: 0 }}
          >
            {TUNNEL_CARDS.map((card, i) => (
              <div
                key={i}
                ref={(el) => { cardElementsRef.current[i] = el; }}
                className="absolute pointer-events-auto group cursor-pointer"
                style={{
                  transformStyle: "preserve-3d",
                  willChange: "transform, opacity",
                  opacity: 1,
                }}
              >
                <div
                  className="relative bg-neutral-900 border border-black/15 hover:border-[var(--tedx-red)] overflow-hidden transition-colors duration-200 shadow-lg"
                  style={{
                    width: "clamp(130px, 17vw, 220px)",
                    height: "clamp(95px, 12vw, 155px)",
                    borderRadius: 2,
                  }}
                >
                  <img
                    src={card.item.src}
                    alt={card.item.title}
                    className="w-full h-full object-cover filter grayscale contrast-110 transition-transform duration-300 group-hover:scale-105"
                    draggable={false}
                  />
                  {/* Subtle TEDx Red tint overlay (15% multiply) */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: "var(--tedx-red)",
                      mixBlendMode: "multiply",
                      opacity: 0.15,
                    }}
                  />
                  {/* Tiny index label */}
                  <span
                    className="absolute top-1.5 left-1.5 text-[#F2EFE9] bg-black/80 px-1 py-0.5 border border-white/10 select-none"
                    style={{
                      fontSize: 9,
                      fontFamily: "var(--font-mono), monospace",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {card.numStr}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* THE RIFT: expanding black circle */}
        <div
          ref={riftRef}
          className="absolute inset-0 z-30 bg-black flex items-center justify-center pointer-events-none"
          style={{ display: "none", clipPath: "circle(0% at 50% 50%)" }}
        >
          <div
            ref={riftQuoteRef}
            className="max-w-2xl text-center px-6"
            style={{ opacity: 0 }}
          >
            <span className="inline-block w-10 h-[2px] bg-[var(--tedx-red)] mb-4" />
            <p
              style={{
                fontFamily: "var(--font-heading), 'Helvetica Neue', Helvetica, Arial, sans-serif",
                fontWeight: 700,
                fontSize: "clamp(1.3rem, 3.8vw, 2.8rem)",
                color: "#F2EFE9",
                lineHeight: 1.25,
                letterSpacing: "-0.02em",
              }}
            >
              There is always something beyond what we see.
            </p>
            <p
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: 11,
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                color: "#888",
                marginTop: 12,
              }}
            >
              Entering the gap
            </p>
          </div>
        </div>

        {/* Expanding Thin Red Ring on Rift Edge */}
        <div
          ref={riftRingRef}
          className="absolute z-[35] border border-[var(--tedx-red)] rounded-full pointer-events-none"
          style={{
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 0,
            height: 0,
            opacity: 0,
          }}
        />
      </div>
    </section>
  );
}
