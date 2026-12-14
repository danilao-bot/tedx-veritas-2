import * as React from "react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={`flex min-h-[44px] w-full border border-white/20 bg-black/60 px-4 py-2 text-sm text-[var(--text-light)] placeholder:text-neutral-400 focus-visible:outline-2 focus-visible:outline-[var(--tedx-red)] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";
