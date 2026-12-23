import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type * as React from "react";

const sectionVariants = cva("scroll-mt-28", {
  variants: {
    variant: {
      default: "space-y-12",
      spaced: "space-y-14",
      hero: "relative pt-28 pb-10 sm:pt-32 md:pt-36 md:pb-16",
      surface:
        "relative overflow-hidden rounded-[40px] border border-transparent bg-surface p-7 sm:p-10 md:p-14 dark:border-border",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

type SectionProps = React.ComponentProps<"section"> &
  VariantProps<typeof sectionVariants>;

function Section({ className, variant = "default", ...props }: SectionProps) {
  return (
    <section
      data-slot="section"
      data-variant={variant}
      className={cn(sectionVariants({ variant }), className)}
      {...props}
    />
  );
}

const sectionGlowVariants = cva(
  "pointer-events-none absolute rounded-full blur-3xl",
  {
    variants: {
      position: {
        "bottom-right": "-right-24 -bottom-24 size-80 bg-accent-warm/10",
        "top-right": "-top-24 -right-24 size-80 bg-accent-warm/10",
        "bottom-left": "-bottom-24 -left-24 size-80 bg-accent-warm/10",
      },
    },
    defaultVariants: {
      position: "bottom-right",
    },
  },
);

type SectionGlowProps = React.ComponentProps<"div"> &
  VariantProps<typeof sectionGlowVariants>;

function SectionGlow({
  className,
  position = "bottom-right",
  ...props
}: SectionGlowProps) {
  return (
    <div
      aria-hidden="true"
      data-slot="section-glow"
      className={cn(sectionGlowVariants({ position }), className)}
      {...props}
    />
  );
}

function AmbientBackground({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      data-slot="ambient-background"
      className={cn("pointer-events-none fixed inset-0 z-0", className)}
      {...props}
    />
  );
}

export {
  AmbientBackground,
  Section,
  SectionGlow,
  sectionGlowVariants,
  sectionVariants,
};
export type { SectionGlowProps, SectionProps };
