import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type * as React from "react";

const iconBoxVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-lg border [&_svg]:shrink-0",
  {
    variants: {
      tone: {
        neutral: "border-border bg-surface-container text-foreground",
        copper: "border-accent-warm/25 bg-accent-warm/10 text-accent-warm-soft",
        blue: "border-sky-400/20 bg-sky-400/10 text-sky-300",
        emerald: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
        muted: "border-border bg-surface-container text-muted-foreground",
      },
      size: {
        sm: "size-8 [&_svg]:size-4",
        md: "size-10 [&_svg]:size-5",
        lg: "size-12 [&_svg]:size-6",
      },
    },
    defaultVariants: {
      tone: "neutral",
      size: "md",
    },
  },
);

type IconBoxProps = React.ComponentProps<"div"> &
  VariantProps<typeof iconBoxVariants>;

function IconBox({
  className,
  tone = "neutral",
  size = "md",
  ...props
}: IconBoxProps) {
  return (
    <div
      data-slot="icon-box"
      data-tone={tone}
      data-size={size}
      className={cn(iconBoxVariants({ tone, size }), className)}
      {...props}
    />
  );
}

export { IconBox, iconBoxVariants };
export type { IconBoxProps };
