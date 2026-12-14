"use client";

import * as React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface Territory {
  id: string;
  num: string;
  title: string;
  question: string;
  category: string;
}

const TERRITORIES: Territory[] = [
  {
    id: "knowing",
    num: "01",
    title: "Knowing & Understanding",
    question: "Why does information rarely equal wisdom?",
    category: "EPISTEMOLOGY",
  },
  {
    id: "systems",
    num: "02",
    title: "Systems & Structures",
    question: "Behind every system lies what it fails to account for.",
    category: "INSTITUTIONS",
  },
  {
    id: "technology",
    num: "03",
    title: "Created by Technology",
    question: "What does humanity actually need versus what tech can do?",
    category: "TECH & AI",
  },
  {
    id: "memory",
    num: "04",
    title: "History & Memory",
    question: "Whose contributions were quietly edited out of the narrative?",
    category: "HERITAGE",
  },
  {
    id: "impact",
    num: "05",
    title: "Intention & Impact",
    question: "Why do good intentions frequently produce unexpected harm?",
    category: "POLICY",
  },
  {
    id: "culture",
    num: "06",
    title: "Culture & Identity",
    question: "Where do ancestral roots and modern self-definition collide?",
    category: "SOCIETY",
  },
  {
    id: "access",
    num: "07",
    title: "Access & Opportunity",
    question: "Which barriers remain invisible until you hit them?",
    category: "EQUITY",
  },
  {
    id: "inaction",
    num: "08",
    title: "Action & Inaction",
    question: "Why do we fail to act on what we already know?",
    category: "BEHAVIOUR",
  },
  {
    id: "ourselves",
    num: "09",
    title: "The Gaps Within Ourselves",
    question: "What lies between who we project and who we truly are?",
    category: "SELF & MIND",
  },
  {
    id: "disciplines",
    num: "10",
    title: "Between Disciplines",
    question: "What sparks when science, art, and philosophy collide?",
    category: "INNOVATION",
  },
];

const SHIFTS = [
  {
    num: "01",
    label: "AWARENESS",
    from: "SEEING",
    to: "NOTICING",
    line: "What the visible surface leaves out.",
  },
  {
    num: "02",
    label: "INQUIRY",
    from: "ASSUMING",
    to: "QUESTIONING",
    line: "Interrogating what everyone accepts.",
  },
  {
    num: "03",
    label: "POSSIBILITY",
    from: "QUESTIONING",
    to: "IMAGINING",
    line: "Discovering what could become.",
  },
];

export function ThemeSection() {
  const [activeShift, setActiveShift] = React.useState(0);
  const [activeTerritory, setActiveTerritory] = React.useState(0);
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);

  const scrollDeck = (dir: "left" | "right") => {
    if (!scrollContainerRef.current) return;
    const amount = 320;
    scrollContainerRef.current.scrollBy({
      left: dir === "right" ? amount : -amount,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="theme"
      className="relative w-full bg-black text-[#F2EFE9] py-24 md:py-32 overflow-hidden border-t border-white/10"
    >
      {/* Background Ambience */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Tag */}
        <div className="flex items-center gap-3 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--tedx-red)]" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-400">
            THEME EXPLORATION · TEDxVeritasUniversity 2.0
          </span>
        </div>

        {/* 1. The Physical Void — Balanced Lockup (Zero clipping, reduced text) */}
        <div className="relative py-10 md:py-16 border-y border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center">
            {/* Left: HIDDEN (Scales cleanly without clipping) */}
            <div className="lg:col-span-4 flex items-center justify-start lg:justify-end overflow-visible">
              <h2 className="font-heading font-black text-5xl sm:text-6xl md:text-7xl lg:text-7xl xl:text-8xl tracking-tight uppercase text-white select-none">
                HIDDEN
              </h2>
            </div>

            {/* Center: The Void (Minimal, crisp, zero text walls) */}
            <div className="lg:col-span-4 relative flex flex-col items-center text-center px-4 py-6 border-y lg:border-y-0 lg:border-x border-white/10">
              <div className="w-6 h-[2px] bg-[var(--tedx-red)] mb-3" />
              <p className="font-serif italic text-base md:text-lg text-neutral-200 leading-snug max-w-xs mb-3">
                &ldquo;There is always something beyond what we see.&rdquo;
              </p>
              <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                Uncovering What We Overlook · Exploring What We Could Become
              </div>
            </div>

            {/* Right: GAPS */}
            <div className="lg:col-span-4 flex items-center justify-start overflow-visible">
              <h2 className="font-heading font-black text-5xl sm:text-6xl md:text-7xl lg:text-7xl xl:text-8xl tracking-tight uppercase text-white select-none">
                GAPS
              </h2>
            </div>
          </div>
        </div>

        {/* 2. Re-imagined Paradigm Shifts (Connected Architectural Horizon) */}
        <div className="mt-20 md:mt-24">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--tedx-red)] mb-1">
                THE CATALYST
              </p>
              <h3 className="font-heading font-bold text-xl md:text-2xl uppercase tracking-tight text-white">
                Three Shifts in Perspective
              </h3>
            </div>
          </div>

          {/* Connected Minimalist Horizon Stepper */}
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-white/15">
            {SHIFTS.map((shift, i) => {
              const isActive = activeShift === i;
              return (
                <div
                  key={shift.num}
                  onMouseEnter={() => setActiveShift(i)}
                  className={`relative p-6 md:p-8 border-b md:border-b-0 md:border-r last:border-r-0 border-white/10 transition-all duration-300 cursor-pointer group ${
                    isActive ? "bg-white/[0.03]" : "hover:bg-white/[0.015]"
                  }`}
                >
                  {/* Top hairline indicator */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-[2px] transition-colors duration-300 ${
                      isActive ? "bg-[var(--tedx-red)]" : "bg-transparent group-hover:bg-white/20"
                    }`}
                  />

                  {/* Numeral & Tag */}
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-mono text-xs font-semibold text-neutral-500 group-hover:text-white transition-colors">
                      {shift.num}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 border border-white/10 text-neutral-400">
                      {shift.label}
                    </span>
                  </div>

                  {/* Typographic Transition: FROM → TO */}
                  <div className="mb-4">
                    <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 block mb-1">
                      {shift.from}
                    </span>
                    <span className="font-heading font-black text-2xl md:text-3xl text-white block tracking-tight group-hover:text-[var(--tedx-red)] transition-colors">
                      → {shift.to}
                    </span>
                  </div>

                  {/* Minimal 1-sentence insight */}
                  <p className="font-sans text-xs text-neutral-400 leading-relaxed">
                    {shift.line}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. The 10 Thematic Territories (Curated Deck) */}
        <div className="mt-20 md:mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--tedx-red)] mb-1">
                SCOPE OF THE EVENT
              </p>
              <h3 className="font-heading font-bold text-xl md:text-2xl uppercase tracking-tight text-white">
                The 10 Thematic Territories
              </h3>
            </div>

            {/* Slider Navigation */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollDeck("left")}
                className="w-9 h-9 border border-white/20 bg-black/60 hover:border-[var(--tedx-red)] hover:bg-[var(--tedx-red)] text-white flex items-center justify-center transition-colors"
                aria-label="Previous territories"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => scrollDeck("right")}
                className="w-9 h-9 border border-white/20 bg-black/60 hover:border-[var(--tedx-red)] hover:bg-[var(--tedx-red)] text-white flex items-center justify-center transition-colors"
                aria-label="Next territories"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Clean Horizontal Dossier Deck */}
          <div
            ref={scrollContainerRef}
            className="flex gap-4 overflow-x-auto pb-6 pt-1 scrollbar-none snap-x snap-mandatory cursor-grab active:cursor-grabbing"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {TERRITORIES.map((t, i) => (
              <div
                key={t.id}
                onClick={() => setActiveTerritory(i)}
                className={`flex-none w-[280px] md:w-[320px] snap-start p-6 border transition-all duration-300 relative group flex flex-col justify-between ${
                  activeTerritory === i
                    ? "bg-neutral-900/90 border-[var(--tedx-red)]"
                    : "bg-neutral-950/70 border-white/10 hover:border-white/30"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-[11px] font-semibold text-[var(--tedx-red)] tracking-wider">
                      TERRITORY {t.num}
                    </span>
                    <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 bg-white/5 border border-white/10 text-neutral-400">
                      {t.category}
                    </span>
                  </div>

                  <h4 className="font-heading font-bold text-lg md:text-xl text-white mb-3 tracking-tight">
                    {t.title}
                  </h4>

                  <p className="font-serif italic text-xs md:text-sm text-neutral-300 border-l-2 border-[var(--tedx-red)] pl-3 leading-relaxed">
                    &ldquo;{t.question}&rdquo;
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-neutral-500">
                  <span>TEDxVeritasUniversity</span>
                  <span className="text-[var(--tedx-red)] group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
