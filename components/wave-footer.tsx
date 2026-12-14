"use client";

import * as React from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/Label";
import { Linkedin, Music2, Twitter, Instagram } from "lucide-react";

export function WaveFooter() {
  const [email, setEmail] = React.useState("");
  const [statusMessage, setStatusMessage] = React.useState<string | null>(null);
  const [isError, setIsError] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setIsError(true);
      setStatusMessage("Please enter a valid email address.");
      return;
    }

    setIsError(false);
    setStatusMessage("Subscribed successfully to updates.");
    setEmail("");
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative bg-black text-[#F2EFE9] pt-28 pb-12 overflow-hidden border-t border-white/10"
    >
      {/* Animated Wave Background: Dual flat red tonal layers with seamless infinite loop */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none opacity-80">
        {/* Back Wave: #3A0A08 (24s loop) */}
        <div
          className="absolute bottom-0 left-0 h-[400px] w-[3600px] animate-wave-back"
          style={{ willChange: "transform" }}
        >
          <svg
            className="w-full h-full"
            viewBox="0 0 3600 500"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <path
              d="M0 260C300 160 600 80 900 140C1200 200 1500 360 1800 260C2100 160 2400 80 2700 140C3000 200 3300 360 3600 260V500H0V260Z"
              fill="#3A0A08"
            />
          </svg>
        </div>

        {/* Front Wave: #5C0D0A (18s undulating loop) */}
        <div
          className="absolute bottom-0 left-0 h-[430px] w-[3600px] animate-wave-front"
          style={{ willChange: "transform" }}
        >
          <svg
            className="w-full h-full"
            viewBox="0 0 3600 500"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <path
              d="M0 300C300 230 600 150 900 200C1200 250 1500 390 1800 300C2100 230 2400 150 2700 200C3000 250 3300 390 3600 300V500H0V300Z"
              fill="#5C0D0A"
            />
          </svg>
        </div>
      </div>

      <div className="container relative z-10 mx-auto px-6 md:px-12 max-w-7xl">
        {/* Top Section: 3-column reference layout */}
        <div className="grid gap-12 md:grid-cols-3 lg:grid-cols-12 pb-16">
          {/* Column 1: Brand Wordmark + Tagline + Social (lg:span 5) */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="font-heading font-black text-2xl tracking-tight">
                <span className="text-[var(--tedx-red)]">TEDx</span>
                <span className="text-white">VeritasUniversity</span>
              </span>
            </div>

            <p className="text-sm italic font-serif text-neutral-400 max-w-sm leading-relaxed">
              &ldquo;Ideas worth spreading, from a university built on truth.&rdquo;
            </p>

            {/* Square Outlined Social Buttons */}
            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="TEDxVeritasUniversity on LinkedIn"
                className="w-10 h-10 min-w-[40px] min-h-[40px] border border-white/20 bg-black/60 hover:border-[var(--tedx-red)] hover:bg-[var(--tedx-red)] text-neutral-300 hover:text-white transition-all flex items-center justify-center"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                aria-label="TEDxVeritasUniversity on TikTok"
                className="w-10 h-10 min-w-[40px] min-h-[40px] border border-white/20 bg-black/60 hover:border-[var(--tedx-red)] hover:bg-[var(--tedx-red)] text-neutral-300 hover:text-white transition-all flex items-center justify-center"
              >
                <Music2 className="w-4 h-4" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="TEDxVeritasUniversity on X"
                className="w-10 h-10 min-w-[40px] min-h-[40px] border border-white/20 bg-black/60 hover:border-[var(--tedx-red)] hover:bg-[var(--tedx-red)] text-neutral-300 hover:text-white transition-all flex items-center justify-center"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="TEDxVeritasUniversity on Instagram"
                className="w-10 h-10 min-w-[40px] min-h-[40px] border border-white/20 bg-black/60 hover:border-[var(--tedx-red)] hover:bg-[var(--tedx-red)] text-neutral-300 hover:text-white transition-all flex items-center justify-center"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links (lg:span 3) */}
          <div className="lg:col-span-3">
            <h3 className="mb-5 text-xs font-mono font-semibold tracking-widest text-neutral-400 uppercase">
              QUICK LINKS
            </h3>
            <ul className="space-y-3 text-sm font-sans text-neutral-300">
              <li>
                <a
                  href="#hero"
                  className="hover:text-[var(--tedx-red)] transition-colors inline-block py-0.5"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#hidden-gaps"
                  className="hover:text-[var(--tedx-red)] transition-colors inline-block py-0.5"
                >
                  Theme
                </a>
              </li>
              <li>
                <a
                  href="#speakers"
                  className="hover:text-[var(--tedx-red)] transition-colors inline-block py-0.5"
                >
                  Speakers
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-[var(--tedx-red)] transition-colors inline-block py-0.5"
                >
                  Schedule
                </a>
              </li>
              <li>
                <a
                  href="/register"
                  className="hover:text-[var(--tedx-red)] transition-colors inline-block py-0.5 font-medium text-white"
                >
                  Register to Attend
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: The Event & Updates (lg:span 4) */}
          <div className="lg:col-span-4">
            <h3 className="mb-5 text-xs font-mono font-semibold tracking-widest text-neutral-400 uppercase">
              THE EVENT
            </h3>
            <ul className="space-y-3 text-sm font-sans text-neutral-300 mb-6">
              <li>
                <a
                  href="https://www.ted.com/participate/organize-a-local-tedx-event/tedx-organizer-guide"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--tedx-red)] transition-colors inline-block py-0.5"
                >
                  TEDx Guidelines
                </a>
              </li>
              <li>
                <a
                  href="/faq#volunteer"
                  className="hover:text-[var(--tedx-red)] transition-colors inline-block py-0.5"
                >
                  Volunteer
                </a>
              </li>
              <li>
                <a
                  href="/faq"
                  className="hover:text-[var(--tedx-red)] transition-colors inline-block py-0.5"
                >
                  FAQ
                </a>
              </li>
            </ul>

            {/* Newsletter Subscription */}
            <form onSubmit={handleSubmit} className="space-y-2 pt-2">
              <Label htmlFor="footer-email" className="text-xs font-mono text-neutral-400">
                STAY UPDATED
              </Label>
              <div className="flex gap-2">
                <Input
                  id="footer-email"
                  placeholder="name@example.com"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-black/80 border-white/20 text-[#F2EFE9] text-xs h-10 focus-visible:outline-[var(--tedx-red)]"
                />
                <Button type="submit" className="h-10 px-4 text-xs">
                  Join
                </Button>
              </div>
              {statusMessage && (
                <p
                  className={`text-[11px] font-mono mt-1 ${
                    isError ? "text-[var(--tedx-red)]" : "text-emerald-400"
                  }`}
                  role="status"
                >
                  {statusMessage}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Bar: Copyright left, Powered by Veritas University Abuja right */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-400">
          <p className="text-center md:text-left">
            &copy; {currentYear} TEDxVeritasUniversity &middot; Licensed by TED &middot; All rights reserved.
          </p>
          <p className="tracking-wider text-[11px] font-semibold text-[#1FA971] uppercase">
            POWERED BY VERITAS UNIVERSITY ABUJA
          </p>
        </div>
      </div>
    </footer>
  );
}
