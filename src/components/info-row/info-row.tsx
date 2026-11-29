import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type * as React from "react";

type InfoRowProps = useRender.ComponentProps<"div">;

function InfoRow({ className, render, ...props }: InfoRowProps) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "group/info-row flex items-center gap-3.5 rounded-lg border border-border bg-surface-container/70 p-3.5 transition-[border-color,background-color] duration-[180ms] [a&]:hover:border-border-strong [a&]:hover:bg-surface-container",
          className,
        ),
      },
      props,
    ),
    render,
    state: {
      slot: "info-row",
    },
  });
}

const infoRowIconVariants = cva(
  "inline-flex shrink-0 items-center justify-center [&_svg]:size-4.5 [&_svg]:shrink-0",
  {
    variants: {
      tone: {
        emerald: "text-success",
        copper: "text-accent-warm-soft",
        muted: "text-muted-foreground",
      },
    },
    defaultVariants: {
      tone: "muted",
    },
  },
);

type InfoRowIconProps = React.ComponentProps<"span"> &
  VariantProps<typeof infoRowIconVariants>;

function InfoRowIcon({
  className,
  tone = "muted",
  ...props
}: InfoRowIconProps) {
  return (
    <span
      data-slot="info-row-icon"
      data-tone={tone}
      className={cn(infoRowIconVariants({ tone }), className)}
      {...props}
    />
  );
}

function InfoRowBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="info-row-body"
      className={cn("flex min-w-0 flex-col gap-0.5", className)}
      {...props}
    />
  );
}

function InfoRowLabel({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="info-row-label"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

function InfoRowValue({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="info-row-value"
      className={cn(
        "type-body leading-snug font-medium break-words text-foreground transition-colors duration-[180ms] [a:hover>&]:text-accent-warm-soft",
        className,
      )}
      {...props}
    />
  );
}

export {
  InfoRow,
  InfoRowBody,
  InfoRowIcon,
  InfoRowLabel,
  InfoRowValue,
  infoRowIconVariants,
};
export type { InfoRowIconProps, InfoRowProps };
