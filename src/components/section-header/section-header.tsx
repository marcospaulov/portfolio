import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type * as React from "react";

const sectionHeaderVariants = cva("group/section-header", {
  variants: {
    align: {
      split: "flex flex-col justify-between gap-5 sm:flex-row sm:items-end",
      center: "mx-auto max-w-2xl space-y-3 text-center",
      left: "space-y-3 text-left",
    },
  },
  defaultVariants: {
    align: "split",
  },
});

type SectionHeaderProps = React.ComponentProps<"header"> &
  VariantProps<typeof sectionHeaderVariants>;

function SectionHeader({
  className,
  align = "split",
  ...props
}: SectionHeaderProps) {
  return (
    <header
      data-slot="section-header"
      data-align={align}
      className={cn(sectionHeaderVariants({ align }), className)}
      {...props}
    />
  );
}

function SectionHeaderGroup({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="section-header-group"
      className={cn("space-y-3", className)}
      {...props}
    />
  );
}

function SectionHeaderEyebrow({
  className,
  children,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="section-header-eyebrow"
      className={cn(
        "type-eyebrow inline-flex items-center gap-2 text-foreground",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="size-1.5 shrink-0 rounded-full bg-accent-warm-soft"
      />
      <span>{children}</span>
    </p>
  );
}

function SectionHeaderTitle({
  className,
  ...props
}: React.ComponentProps<"h2">) {
  return (
    <h2
      data-slot="section-header-title"
      className={cn("type-heading font-heading text-foreground", className)}
      {...props}
    />
  );
}

function SectionHeaderDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="section-header-description"
      className={cn(
        "type-body text-muted-foreground group-data-[align=split]/section-header:max-w-[44ch]",
        className,
      )}
      {...props}
    />
  );
}

export {
  SectionHeader,
  SectionHeaderDescription,
  SectionHeaderEyebrow,
  SectionHeaderGroup,
  SectionHeaderTitle,
  sectionHeaderVariants,
};
export type { SectionHeaderProps };
