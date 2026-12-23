import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[20px] border-[1.5px] border-transparent bg-clip-padding text-base leading-none font-medium tracking-[-0.02em] whitespace-nowrap transition-[background-color,border-color,color,transform,opacity,box-shadow] duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] outline-none select-none focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "border-primary bg-primary text-primary-foreground hover:bg-primary-hover hover:border-primary-hover",
        outline:
          "border-primary bg-surface-container font-[450] text-foreground hover:bg-background aria-expanded:bg-background dark:border-border-strong dark:hover:border-foreground",
        secondary:
          "border-border bg-surface-container text-foreground hover:border-primary hover:bg-surface aria-expanded:bg-surface",
        ghost:
          "border-transparent bg-transparent text-muted-foreground hover:bg-muted/70 hover:text-foreground aria-expanded:bg-muted/70",
        satellite:
          "rounded-full border-transparent bg-surface-container text-foreground shadow-pill hover:bg-primary hover:text-primary-foreground",
        signal:
          "rounded-[24px] border-transparent bg-accent-warm-soft text-accent-warm-foreground hover:bg-accent-clay",
        destructive:
          "border-destructive bg-destructive text-accent-warm-foreground hover:bg-accent-clay focus-visible:ring-destructive/40",
        link: "border-transparent px-0 text-accent-clay underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 gap-2 px-6 py-2",
        xs: "h-8 gap-1.5 rounded-[20px] px-3.5 text-sm [&_svg:not([class*='size-'])]:size-3.5",
        sm: "h-10 gap-1.5 rounded-[20px] px-5 text-sm [&_svg:not([class*='size-'])]:size-4",
        lg: "h-12 gap-2.5 px-7 text-base",
        icon: "size-11 rounded-full p-0",
        "icon-xs":
          "size-9 rounded-full p-0 [&_svg:not([class*='size-'])]:size-4",
        "icon-sm": "size-10 rounded-full p-0",
        "icon-lg":
          "size-14 rounded-full p-0 [&_svg:not([class*='size-'])]:size-5",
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
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
