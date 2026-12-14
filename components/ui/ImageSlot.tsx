import React from "react";

interface ImageSlotProps {
  aspectRatio?: "4/5" | "3/2" | "16/9";
  className?: string;
  caption?: string;
}

export function ImageSlot({
  aspectRatio = "4/5",
  className = "",
  caption = "Photo TBA",
}: ImageSlotProps) {
  const aspectClass =
    aspectRatio === "4/5" ? "aspect-[4/5]" : aspectRatio === "3/2" ? "aspect-[3/2]" : "aspect-[16/9]";

  return (
    <div
      className={`relative w-full ${aspectClass} bg-[#141414] border border-white/10 flex items-center justify-center select-none ${className}`}
    >
      <span className="text-[11px] font-mono uppercase tracking-widest text-white/40">
        {caption}
      </span>
    </div>
  );
}
