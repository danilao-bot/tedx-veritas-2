"use client";

import { useEffect, useState } from "react";
import { EVENT_CONFIG } from "@/config/event";
import { calculateTimeRemaining, formatCountdownUnit, type TimeRemaining } from "@/lib/countdown";

interface CountdownProps {
  className?: string;
  dark?: boolean;
}

export function Countdown({ className = "", dark = true }: CountdownProps) {
  const [mounted, setMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>(() =>
    calculateTimeRemaining(EVENT_CONFIG.EVENT_DATE)
  );

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeRemaining(EVENT_CONFIG.EVENT_DATE));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (timeLeft.isOver) {
    return (
      <div
        suppressHydrationWarning
        className={`font-mono text-xs uppercase tracking-widest ${dark ? "text-white/70" : "text-[#0A0A0A]/70"} ${className}`}
      >
        {timeLeft.statusText}
      </div>
    );
  }

  const units = [
    { label: "DAYS", value: formatCountdownUnit(timeLeft.days) },
    { label: "HOURS", value: formatCountdownUnit(timeLeft.hours) },
    { label: "MINS", value: formatCountdownUnit(timeLeft.minutes) },
    { label: "SECS", value: formatCountdownUnit(timeLeft.seconds) },
  ];

  return (
    <div
      suppressHydrationWarning
      className={`flex items-center gap-4 sm:gap-8 tabular-nums ${className}`}
    >
      {units.map((unit) => (
        <div key={unit.label} className="flex flex-col items-start" suppressHydrationWarning>
          <span
            suppressHydrationWarning
            className="font-display font-black text-3xl sm:text-5xl md:text-6xl tracking-tight leading-none text-white"
          >
            {unit.value}
          </span>
          <span
            suppressHydrationWarning
            className={`font-mono text-[10px] sm:text-xs uppercase tracking-[0.14em] mt-2 ${
              dark ? "text-white/50" : "text-white/70"
            }`}
          >
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
