import * as React from "react";
import { Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
  isLoading?: boolean;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, isLoading, ...props }, ref) => {
    return (
      <div className="relative w-full">
        {isLoading && (
          <div className="absolute top-2 right-2 flex items-center gap-1.5 text-xs text-muted-foreground z-10 bg-white/80 px-2 flex-col rounded">
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            파싱 중...
          </div>
        )}
        <textarea
          className={cn(
            "flex min-h-[240px] max-h-[480px] w-full rounded-sm border border-border bg-white p-3 text-[14px] leading-5 placeholder:text-muted-foreground focus-visible:outline-none focus-visible:shadow-focus focus-visible:border-primary-600 hover:border-border-strong active:border-primary-600 disabled:cursor-not-allowed disabled:bg-surface-2 transition-colors duration-200",
            error && "border-danger-600 focus-visible:border-danger-600",
            className,
          )}
          ref={ref}
          disabled={isLoading || props.disabled}
          aria-invalid={error}
          {...props}
        />
      </div>
    );
  },
);
Textarea.displayName = "Textarea";

export { Textarea };
