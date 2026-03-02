import * as React from "react";
import { Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";

export interface InputProps extends React.ComponentProps<"input"> {
  error?: boolean;
  isLoading?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, isLoading, ...props }, ref) => {
    return (
      <div className="relative w-full">
        <input
          type={type}
          className={cn(
            "flex h-[44px] w-full rounded-sm border border-border bg-white px-3 py-2 text-[14px] leading-5 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:shadow-focus focus-visible:border-primary-600 hover:border-border-strong active:border-primary-600 disabled:cursor-not-allowed disabled:bg-surface-2 disabled:text-slate-400 transition-colors duration-200",
            error && "border-danger-600 focus-visible:border-danger-600",
            type === "number" && "tabular-nums",
            className,
          )}
          ref={ref}
          disabled={isLoading || props.disabled}
          aria-invalid={error}
          {...props}
        />
        {isLoading && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
          </div>
        )}
      </div>
    );
  },
);
Input.displayName = "Input";

export { Input };
