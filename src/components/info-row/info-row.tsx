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
          "group/info-row flex items-center gap-4 rounded-[20px] border border-border bg-surface-container p-4 transition-[border-color,background-color,transform] duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] [a&]:hover:border-foreground [a&]:hover:-translate-y-0.5",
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
  "inline-flex size-10 shrink-0 items-center justify-center rounded-full [&_svg]:size-4.5 [&_svg]:shrink-0",
  {
    variants: {
      tone: {
        emerald: "bg-background text-success",
        copper: "bg-background text-accent-warm-soft",
        muted: "bg-background text-foreground",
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
      className={cn("type-label text-muted-foreground", className)}
      {...props}
    />
  );
}

function InfoRowValue({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="info-row-value"
      className={cn(
        "type-body leading-snug font-medium break-words text-foreground transition-colors duration-[180ms] [a:hover>&]:text-accent-clay",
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
