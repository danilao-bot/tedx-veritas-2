"use client";

import * as React from "react";

export function AdaptiveBrand() {
  const [isDarkSection, setIsDarkSection] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      // In the hero tunnel section (0 to ~80% of hero), the stage is off-white (#F2EFE9).
      // After ~80% of hero (when the black rift circle finishes) and into sections 2, 3, 4, it is black (#000000).
      // We also check elements or scroll position.
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      // Hero scroll container is around 300vh - 400vh. At ~2.4vh+, it transitions to black.
      if (scrollY > vh * 2.2) {
        setIsDarkSection(true);
      } else {
        setIsDarkSection(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-4 left-4 md:top-6 md:left-6 z-50 pointer-events-auto">
      <a
        href="#main-content"
        className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-mono tracking-tight transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-[var(--tedx-red)] ${
          isDarkSection
            ? "text-[#F2EFE9] bg-black/40 backdrop-blur-xs border border-white/10"
            : "text-[#000000] bg-[#F2EFE9]/60 backdrop-blur-xs border border-black/10"
        }`}
        aria-label="TEDxVeritasUniversity 2.0 Home"
      >
        <span className="font-bold text-sm tracking-tight font-heading">
          <span className="text-[var(--tedx-red)] font-black">TEDx</span>VeritasUniversity
        </span>
        <span className="text-[10px] uppercase font-mono px-1 py-0.5 border border-current opacity-70">
          2.0
        </span>
      </a>
    </header>
  );
}
