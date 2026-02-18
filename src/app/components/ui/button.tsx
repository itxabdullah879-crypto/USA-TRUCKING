import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "./utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] focus-visible:ring-offset-2 active:scale-[0.97] hover:-translate-y-[3px]",
  {
    variants: {
      variant: {
        default: "bg-[#FACC15] text-[#000] shadow-[0_8px_20px_rgba(0,0,0,0.2)] hover:bg-[#EAB308]",
        primary: "bg-[#FACC15] text-[#000] shadow-[0_8px_20px_rgba(0,0,0,0.2)] hover:bg-[#EAB308]",
        secondary:
          "bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#0F172A]",
        outline:
          "border-2 border-[#1E293B] bg-transparent text-[#1E293B] hover:bg-[#1E293B] hover:text-white",
        destructive:
          "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive",
        ghost:
          "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline hover:translate-y-0",
      },
      size: {
        default: "h-12 px-6 py-3",
        sm: "h-9 rounded-md gap-1.5 px-4",
        lg: "h-14 rounded-lg px-10 text-lg",
        icon: "size-11 rounded-md",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
