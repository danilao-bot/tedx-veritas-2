import * as React from "react";
import Link from "next/link";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  size?: "default" | "sm" | "lg" | "icon";
  href?: string;
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "default", size = "default", href, children, ...props }, ref) => {
    let variantStyles = "bg-[var(--tedx-red)] text-white hover:bg-[var(--red-shade-4)]";
    if (variant === "ghost") {
      variantStyles = "bg-transparent text-[var(--text-light)] hover:bg-white/10";
    } else if (variant === "outline") {
      variantStyles = "border border-white/20 bg-transparent text-[var(--text-light)] hover:bg-white/10";
    } else if (variant === "secondary") {
      variantStyles = "bg-[var(--red-shade-2)] text-white hover:bg-[var(--red-shade-3)]";
    }

    let sizeStyles = "min-h-[44px] px-5 py-2 text-sm font-semibold tracking-wider uppercase";
    if (size === "icon") {
      sizeStyles = "w-11 h-11 min-h-[44px] min-w-[44px] p-0 flex items-center justify-center";
    } else if (size === "sm") {
      sizeStyles = "min-h-[44px] px-3 py-1 text-xs font-semibold tracking-wider";
    } else if (size === "lg") {
      sizeStyles = "min-h-[48px] px-8 py-3 text-base font-bold tracking-wider";
    }

    const fullClassName = `inline-flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-[var(--tedx-red)] disabled:opacity-50 disabled:pointer-events-none cursor-pointer ${variantStyles} ${sizeStyles} ${className}`;

    if (href) {
      return (
        <Link href={href} className={fullClassName}>
          {children}
        </Link>
      );
    }

    return (
      <button
        ref={ref}
        className={fullClassName}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
