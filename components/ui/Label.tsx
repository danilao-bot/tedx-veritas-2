import * as React from "react";

export interface LabelProps
  extends React.LabelHTMLAttributes<HTMLLabelElement> {}

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className = "", ...props }, ref) => {
    return (
      <label
        ref={ref}
        className={`text-xs font-mono font-medium tracking-wider uppercase text-neutral-300 block mb-1.5 ${className}`}
        {...props}
      />
    );
  }
);
Label.displayName = "Label";
