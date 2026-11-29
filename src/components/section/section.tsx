import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type * as React from "react";

const sectionVariants = cva("scroll-mt-24", {
  variants: {
    variant: {
      default: "space-y-10",
      spaced: "space-y-12",
      hero: "relative -mt-16 pt-24 pb-8 sm:pt-28 md:pt-30 md:pb-12",
      surface:
        "relative overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-10 md:p-12",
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
        "bottom-right": "-right-24 -bottom-24 size-80 bg-accent-warm/8",
        "top-right": "-top-24 -right-24 size-80 bg-accent-warm/8",
        "bottom-left": "-bottom-24 -left-24 size-80 bg-accent-warm/8",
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
    >
      <div className="studio-aura absolute inset-0" />
    </div>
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
