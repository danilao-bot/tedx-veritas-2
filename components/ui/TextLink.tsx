import React from "react";
import Link from "next/link";

interface TextLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export function TextLink({ href, children, className = "" }: TextLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-1.5 text-sm font-sans font-semibold tracking-wide text-white underline underline-offset-4 decoration-1 decoration-white/40 hover:decoration-[#C8281E] hover:text-[#C8281E] transition-colors duration-200 ${className}`}
    >
      <span>{children}</span>
      <span aria-hidden="true">→</span>
    </Link>
  );
}
