import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// shadcn/ui button, restyled with the Azafrán palette: square corners, a fill that rises on hover.
// Flat, square buttons: one solid action at a time.
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-sans text-[0.95rem] font-normal tracking-[-0.01em] transition-[background-color,color,opacity] duration-300 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        saffron: "bg-ink text-white hover:bg-ink/85",
        dark: "bg-ink text-white hover:bg-ink/85",
        light: "bg-white text-ink hover:bg-white/85",
        outline: "border border-ink text-ink hover:bg-ink hover:text-white",
      },
      size: {
        default: "h-14 px-9",
        sm: "h-11 px-5 text-sm",
        lg: "h-[4.25rem] px-12 text-[1.15rem]",
      },
    },
    defaultVariants: { variant: "dark", size: "default" },
  }
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
});
Button.displayName = "Button";

export { Button, buttonVariants };
