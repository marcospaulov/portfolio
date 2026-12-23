import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type * as React from "react";

const brandVariants = cva(
  "group/brand inline-flex items-center transition-opacity duration-[180ms] hover:opacity-85",
  {
    variants: {
      size: {
        default: "gap-2.5",
        sm: "gap-2",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

type BrandProps = useRender.ComponentProps<"a"> &
  VariantProps<typeof brandVariants>;

function Brand({ className, size = "default", render, ...props }: BrandProps) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        className: cn(brandVariants({ size }), className),
      },
      props,
    ),
    render,
    state: {
      slot: "brand",
      size,
    },
  });
}

function BrandMark({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="brand-mark"
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold tracking-tight text-primary-foreground",
        "size-8 group-data-[size=sm]/brand:size-7",
        className,
      )}
      {...props}
    />
  );
}

function BrandText({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="brand-text"
      className={cn(
        "flex items-baseline gap-2 group-data-[size=sm]/brand:flex-row group-data-[size=sm]/brand:items-center",
        className,
      )}
      {...props}
    />
  );
}

function BrandName({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="brand-name"
      className={cn(
        "font-heading text-[1.1875rem] leading-none font-medium tracking-[-0.025em] text-foreground group-data-[size=sm]/brand:text-base",
        className,
      )}
      {...props}
    />
  );
}

function BrandTagline({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="brand-tagline"
      className={cn("type-label text-muted-foreground", className)}
      {...props}
    />
  );
}

export { Brand, BrandMark, BrandName, BrandTagline, BrandText, brandVariants };
export type { BrandProps };
