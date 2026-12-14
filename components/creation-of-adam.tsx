"use client";

import * as React from "react";

/*
 * Creation of Adam — High-Definition ASCII & Voxel Canvas Effect
 * Reconstructed with box-max density extraction to match the reference:
 * - Solid hand volumes from wrist to fingertips
 * - Bold alphanumeric glyphs (X, K, 8, 0, %, #) along finger contours
 * - Solid filled square blocks (■) on core highlights
 * - Continuous matrix grid dots across the background
 * - Electric blue & TEDx red accent cells
 * - Interactive scroll reach with a guaranteed non-touching tension gap
 */

const CHAR_SET = [
  " ",
  "·",
  ".",
  ":",
  "-",
  "=",
  "+",
  "*",
  "X",
  "K",
  "0",
  "8",
  "%",
  "#",
  "@",
];

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}

export function CreationOfAdam() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let animFrame = 0;
    let isVisible = true;
    let lastTime = 0;

    // Load master 1024x423 high-resolution reference image
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = "/creation-of-adam-master.png";

    let gridCols = 0;
    let gridRows = 0;
    let cellSize = 5.5;
    let dpr = 1;
    let canvasW = 0;
    let canvasH = 0;

    interface Cell {
      gx: number;
      gy: number;
      lum: number;
      isBlue: boolean;
      isRed: boolean;
      charIndex: number;
      isLeftHalf: boolean;
    }

    let cells: Cell[] = [];

    const buildGrid = () => {
      if (!img.complete || img.naturalWidth === 0) return;

      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      const isMobile = window.innerWidth < 768;

      // Cell size tuned for dense, anatomical structure
      cellSize = isMobile ? 5.0 : 5.8;

      canvasW = rect.width;
      canvasH = rect.height;
      canvas.width = Math.round(canvasW * dpr);
      canvas.height = Math.round(canvasH * dpr);

      gridCols = Math.floor((canvasW * dpr) / cellSize);
      gridRows = Math.floor((canvasH * dpr) / cellSize);
      if (gridCols <= 0 || gridRows <= 0) return;

      // Offscreen canvas at native image resolution for box-max extraction
      const off = document.createElement("canvas");
      const imgW = img.naturalWidth;
      const imgH = img.naturalHeight;
      off.width = imgW;
      off.height = imgH;
      const offCtx = off.getContext("2d", { willReadFrequently: true });
      if (!offCtx) return;

      offCtx.drawImage(img, 0, 0, imgW, imgH);
      const imgData = offCtx.getImageData(0, 0, imgW, imgH).data;

      cells = [];
      const splitCol = Math.floor(gridCols / 2);

      // Preserve aspect ratio mapping from source image to grid
      const imgAspect = imgW / imgH;
      const gridAspect = gridCols / gridRows;
      let sx = 0, sy = 0, sw = imgW, sh = imgH;

      if (imgAspect > gridAspect) {
        sw = imgH * gridAspect;
        sx = (imgW - sw) / 2;
      } else {
        sh = imgW / gridAspect;
        sy = (imgH - sh) / 2;
      }

      for (let gy = 0; gy < gridRows; gy++) {
        for (let gx = 0; gx < gridCols; gx++) {
          // Map cell (gx, gy) to exact pixel box in source image
          const normX0 = gx / gridCols;
          const normX1 = (gx + 1) / gridCols;
          const normY0 = gy / gridRows;
          const normY1 = (gy + 1) / gridRows;

          const srcX0 = Math.floor(sx + normX0 * sw);
          const srcX1 = Math.min(imgW - 1, Math.ceil(sx + normX1 * sw));
          const srcY0 = Math.floor(sy + normY0 * sh);
          const srcY1 = Math.min(imgH - 1, Math.ceil(sy + normY1 * sh));

          let maxL = 0;
          let sumL = 0;
          let count = 0;
          let hasBlue = false;
          let hasRed = false;

          for (let py = srcY0; py <= srcY1; py++) {
            for (let px = srcX0; px <= srcX1; px++) {
              const idx = (py * imgW + px) * 4;
              const r = imgData[idx];
              const g = imgData[idx + 1];
              const b = imgData[idx + 2];

              const l = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
              if (l > maxL) maxL = l;
              sumL += l;
              count++;

              // Detect blue accent pixels
              if (b > r + 30 && b > g + 15) {
                hasBlue = true;
              }
              // Detect red accent pixels
              if (r > g + 40 && r > b + 40) {
                hasRed = true;
              }
            }
          }

          const avgL = count > 0 ? sumL / count : 0;
          // Fusion: maxL preserves sharp glyph edges, avgL preserves smooth shading
          let lum = maxL * 0.78 + avgL * 0.22;

          // Scatter accent highlights if not directly captured
          if (lum > 0.38 && !hasBlue && !hasRed) {
            if ((gx * 19 + gy * 37) % 31 === 0) hasBlue = true;
            else if ((gx * 17 + gy * 31) % 43 === 0) hasRed = true;
          }

          const charIndex = Math.min(
            CHAR_SET.length - 1,
            Math.floor(lum * CHAR_SET.length)
          );

          cells.push({
            gx,
            gy,
            lum,
            isBlue: hasBlue,
            isRed: hasRed,
            charIndex,
            isLeftHalf: gx < splitCol,
          });
        }
      }
    };

    img.onload = buildGrid;
    if (img.complete) buildGrid();

    const handleResize = () => {
      buildGrid();
    };
    window.addEventListener("resize", handleResize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !animFrame) {
          lastTime = performance.now();
          animFrame = requestAnimationFrame(render);
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const render = (now: number) => {
      animFrame = 0;
      if (!isVisible || !ctx) return;

      const isMobile = window.innerWidth < 768;
      const minInterval = isMobile ? 32 : 18;
      if (now - lastTime < minInterval) {
        animFrame = requestAnimationFrame(render);
        return;
      }
      lastTime = now;

      const rect = container.getBoundingClientRect();
      const scrollDist = container.offsetHeight - window.innerHeight;
      const scrollP = scrollDist > 0 ? clamp(-rect.top / scrollDist, 0, 1) : 0;

      const cw = canvas.width;
      const ch = canvas.height;

      // Pure jet black background
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, cw, ch);

      if (cells.length === 0) {
        animFrame = requestAnimationFrame(render);
        return;
      }

      ctx.save();
      ctx.font = `bold ${Math.round(cellSize * 0.95)}px ui-monospace, SFMono-Regular, Menlo, Monaco, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const splitX = Math.floor(gridCols / 2) * cellSize;
      const maxSpread = isMobile ? cellSize * 4.5 : cellSize * 7.5;
      // Scroll-driven reach: starts spread apart, glides toward center as user scrolls
      const currentSpread = (1 - scrollP) * maxSpread;
      const minGap = cellSize * 2.8; // Guaranteed gap: hands NEVER touch

      for (let i = 0; i < cells.length; i++) {
        const c = cells[i];

        // Stable, solid luminance — zero wave artifacts or flickering across the hands
        const currentLum = c.lum;

        // Slide Adam's hand (left) and God's hand (right)
        const offsetX = c.isLeftHalf ? -currentSpread : currentSpread;
        const px = c.gx * cellSize + offsetX;
        const py = c.gy * cellSize;

        const cx = px + cellSize / 2;
        const cy = py + cellSize / 2;

        // Gap enforcement: between the two index fingertips, maintain pure tension void
        const distFromCenter = Math.abs(cx - splitX);
        if (distFromCenter < minGap / 2) {
          continue; // void
        }

        // 1. Uniform matrix background grid points for dark cells
        if (currentLum < 0.16) {
          ctx.fillStyle = "rgba(255, 255, 255, 0.055)";
          ctx.fillRect(cx - 0.75, cy - 0.75, 1.5, 1.5);
          continue;
        }

        // 2. Color mapping for hands
        if (c.isBlue) {
          // Electric blue accent (#3ca6ff from recipe)
          ctx.fillStyle = "#3ca6ff";
        } else if (c.isRed) {
          // TEDx Red accent (#E62B1E)
          ctx.fillStyle = "#E62B1E";
        } else if (currentLum > 0.72) {
          // Bright white specular highlights
          ctx.fillStyle = "#FFFFFF";
        } else if (currentLum > 0.44) {
          // Silver / light gray midtone
          ctx.fillStyle = "#D4D4D4";
        } else {
          // Shadow / edge contour
          ctx.fillStyle = "#888888";
        }

        // 4. Glyph vs Solid Voxel Block rendering (as in reference image)
        if (currentLum > 0.75 && (c.gx + c.gy) % 2 === 0) {
          // Solid filled square block for highlights/metacarpals
          const blockSize = cellSize * 0.88;
          ctx.fillRect(cx - blockSize / 2, cy - blockSize / 2, blockSize, blockSize);
        } else {
          // Bold monospace ASCII character
          const glyph = CHAR_SET[c.charIndex] || "·";
          ctx.fillText(glyph, cx, cy);
        }
      }

      ctx.restore();
      animFrame = requestAnimationFrame(render);
    };

    animFrame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener("resize", handleResize);
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative bg-black text-[#F2EFE9] select-none"
      style={{ height: "250vh" }}
      id="hidden-gaps"
    >
      {/* Sticky 100svh Viewport Stage */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col items-center justify-center bg-black">
        {/* Subtle section kicker */}
        <div className="absolute top-5 left-0 right-0 z-20 flex justify-center pointer-events-none">
          <span
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: 10,
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              color: "#666",
              background: "rgba(0,0,0,0.75)",
              padding: "4px 12px",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            The Reach · Michelangelo&apos;s Creation of Adam
          </span>
        </div>

        {/* Canvas Display */}
        <div
          className="relative w-full flex items-center justify-center px-4"
          style={{ maxWidth: 1100, height: "min(74vh, 680px)" }}
        >
          <canvas
            ref={canvasRef}
            role="img"
            aria-label="Two hands reaching toward each other, rendered in ASCII, from Michelangelo's The Creation of Adam."
            className="w-full h-full"
            style={{ background: "#000000", display: "block" }}
          />
        </div>

        {/* One short line of text */}
        <div className="relative z-20 text-center px-4 mt-2">
          <p
            style={{
              fontFamily: "var(--font-heading), 'Helvetica Neue', Helvetica, Arial, sans-serif",
              fontWeight: 500,
              fontSize: "clamp(0.95rem, 1.8vw, 1.25rem)",
              color: "#F2EFE9",
              letterSpacing: "0.01em",
            }}
          >
            The space between is where it begins.
          </p>
          <div className="mt-2 flex items-center justify-center gap-1.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--tedx-red)]" />
            <span
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: 10,
                textTransform: "uppercase",
                letterSpacing: "0.18em",
                color: "#666",
              }}
            >
              Never touching · Always reaching
            </span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--tedx-red)]" />
          </div>
        </div>
      </div>
    </section>
  );
}
