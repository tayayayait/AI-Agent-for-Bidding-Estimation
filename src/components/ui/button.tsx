import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:shadow-focus disabled:pointer-events-none disabled:bg-slate-200 disabled:text-slate-400 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 duration-200",
  {
    variants: {
      variant: {
        default: "bg-primary-700 text-white hover:bg-primary-800 active:bg-primary-900 border border-transparent disabled:border-transparent",
        destructive: "bg-danger-600 text-white hover:bg-[#B91C1C] active:bg-[#7F1D1D] focus-visible:ring-[#DC2626]/25 border border-transparent disabled:border-transparent",
        outline: "border border-border bg-white text-foreground hover:border-color-border-strong hover:bg-color-surface-2 active:bg-slate-200",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary-700 underline-offset-4 hover:underline",
      },
      size: {
        default: "h-[44px] px-[14px]", // M
        sm: "h-9 rounded-md px-3",
        lg: "h-[48px] px-4", // L (주요 CTA)
        icon: "h-[44px] w-[44px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  isLoading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, isLoading, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={isLoading || props.disabled}
        aria-busy={isLoading}
        {...props}
      >
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {children}
      </Comp>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
