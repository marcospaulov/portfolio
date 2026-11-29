import { Badge } from "@ui/badge";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type * as React from "react";

const pulseDotVariants = cva("relative inline-flex shrink-0", {
  variants: {
    size: {
      sm: "size-1.5",
      md: "size-2",
    },
    tone: {
      emerald:
        "[&>[data-slot=pulse-ring]]:bg-success [&>[data-slot=pulse-core]]:bg-success",
      copper:
        "[&>[data-slot=pulse-ring]]:bg-accent-warm [&>[data-slot=pulse-core]]:bg-accent-warm",
      zinc: "[&>[data-slot=pulse-ring]]:bg-muted-foreground [&>[data-slot=pulse-core]]:bg-muted-foreground",
    },
  },
  defaultVariants: {
    size: "md",
    tone: "emerald",
  },
});

type PulseDotProps = React.ComponentProps<"span"> &
  VariantProps<typeof pulseDotVariants> & {
    pulse?: boolean;
  };

function PulseDot({
  className,
  size = "md",
  tone = "emerald",
  pulse = false,
  ...props
}: PulseDotProps) {
  return (
    <span
      aria-hidden="true"
      data-slot="pulse-dot"
      data-tone={tone}
      className={cn(pulseDotVariants({ size, tone }), className)}
      {...props}
    >
      {pulse && (
        <span
          data-slot="pulse-ring"
          className="absolute inline-flex size-full animate-ping rounded-full opacity-60 motion-reduce:hidden"
        />
      )}
      <span
        data-slot="pulse-core"
        className="relative inline-flex size-full rounded-full"
      />
    </span>
  );
}

type StatusBadgeProps = React.ComponentProps<typeof Badge>;

function StatusBadge({
  className,
  variant = "copper",
  ...props
}: StatusBadgeProps) {
  return (
    <Badge
      data-slot="status-badge"
      variant={variant}
      className={cn("h-auto gap-2 px-3.5 py-1 text-sm font-medium", className)}
      {...props}
    />
  );
}

export { PulseDot, pulseDotVariants, StatusBadge };
export type { PulseDotProps, StatusBadgeProps };
