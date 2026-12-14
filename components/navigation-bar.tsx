"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export function NavigationBar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [isDarkSection, setIsDarkSection] = React.useState(false);

  React.useEffect(() => {
    const checkBackground = () => {
      const hero = document.getElementById("hero");
      if (hero) {
        const rect = hero.getBoundingClientRect();
        const scrollable = hero.offsetHeight - window.innerHeight;
        // In the hero (350vh total height), the rift starts expanding at 76% (progress = 0.76)
        // and covers the navbar at ~85% (progress = 0.85).
        // Before 0.85, the viewport is off-white (#F2EFE9).
        // At or after 0.85, and for all subsequent sections (#hidden-gaps, #speakers, #contact),
        // the background is pure black (#000000).
        const progress = scrollable > 0 ? -rect.top / scrollable : 0;
        setIsDarkSection(progress >= 0.84);
      } else {
        setIsDarkSection(window.scrollY > window.innerHeight * 2.5);
      }
    };

    window.addEventListener("scroll", checkBackground, { passive: true });
    window.addEventListener("resize", checkBackground, { passive: true });
    checkBackground();

    let rafId: number;
    const pollLoop = () => {
      checkBackground();
      rafId = requestAnimationFrame(pollLoop);
    };
    rafId = requestAnimationFrame(pollLoop);

    return () => {
      window.removeEventListener("scroll", checkBackground);
      window.removeEventListener("resize", checkBackground);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const navLinks = [
    { label: "ABOUT", href: "#hero" },
    { label: "THEME", href: "#hidden-gaps" },
    { label: "SPEAKERS", href: "#speakers" },
    { label: "SCHEDULE", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 py-3.5 backdrop-blur-md transition-all duration-300 ${
        isDarkSection
          ? "bg-black/60 border-b border-white/10 text-[#F2EFE9] shadow-lg shadow-black/25"
          : "bg-[#F2EFE9]/75 border-b border-black/10 text-black shadow-xs"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Left: Brand Wordmark (adapts black/white text to background) */}
        <div className="flex items-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 group focus-visible:outline-2 focus-visible:outline-[var(--tedx-red)]"
            aria-label="TEDxVeritasUniversity Home"
          >
            <span className="font-heading font-black text-lg md:text-xl tracking-tight transition-colors duration-200">
              <span className="text-[var(--tedx-red)]">TEDx</span>
              <span className={isDarkSection ? "text-white" : "text-black"}>
                VeritasUniversity
              </span>
            </span>
          </Link>
        </div>

        {/* Center: Register To Attend Slanted Red Button (Always high contrast) */}
        <div className="hidden md:flex items-center justify-center">
          <a
            href="/register"
            className="group relative inline-flex items-center justify-center px-8 py-2.5 bg-[var(--tedx-red)] hover:bg-[#d02418] text-white font-heading font-bold text-xs uppercase tracking-wider transition-all duration-200 transform -skew-x-12 shadow-md hover:shadow-red-600/30 focus-visible:outline-2 focus-visible:outline-white"
          >
            <span className="inline-block transform skew-x-12">
              REGISTER TO ATTEND
            </span>
          </a>
        </div>

        {/* Right: Navigation Links (adapts color to light/dark background) */}
        <nav
          className="hidden md:flex items-center space-x-6 lg:space-x-8 text-xs font-mono tracking-widest"
          aria-label="Primary Navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`transition-colors duration-200 py-1 font-semibold ${
                isDarkSection
                  ? "text-neutral-200 hover:text-[var(--tedx-red)]"
                  : "text-neutral-800 hover:text-[var(--tedx-red)]"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile: Hamburger and Register Button */}
        <div className="flex md:hidden items-center gap-3">
          <a
            href="/register"
            className="inline-flex items-center justify-center px-3 py-1.5 bg-[var(--tedx-red)] text-white font-heading font-bold text-[10px] uppercase tracking-wider transform -skew-x-12"
          >
            <span className="transform skew-x-12">REGISTER</span>
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 transition-colors ${
              isDarkSection
                ? "text-white hover:text-[var(--tedx-red)]"
                : "text-black hover:text-[var(--tedx-red)]"
            }`}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (Matches light/dark glass mode) */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden border-b px-6 py-6 space-y-4 backdrop-blur-xl transition-colors duration-200 ${
            isDarkSection
              ? "bg-black/95 border-white/10 text-white"
              : "bg-[#F2EFE9]/95 border-black/10 text-black"
          }`}
        >
          <nav className="flex flex-col space-y-3 font-mono text-sm tracking-wider">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2 border-b transition-colors ${
                  isDarkSection
                    ? "border-white/5 text-neutral-300 hover:text-[var(--tedx-red)]"
                    : "border-black/5 text-neutral-700 hover:text-[var(--tedx-red)]"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2">
            <a
              href="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center py-3 bg-[var(--tedx-red)] text-white font-heading font-bold text-xs uppercase tracking-wider"
            >
              REGISTER TO ATTEND
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
