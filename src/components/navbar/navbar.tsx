import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cn } from "cn";
import type * as React from "react";

interface NavbarProps extends React.ComponentProps<"header"> {
  scrolled?: boolean;
}

function Navbar({ className, scrolled = false, ...props }: NavbarProps) {
  return (
    <header
      data-slot="navbar"
      data-scrolled={scrolled || undefined}
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-[background-color,border-color,backdrop-filter] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
        scrolled
          ? "border-border/80 bg-background/85 backdrop-blur-md"
          : "border-transparent bg-transparent",
        className,
      )}
      {...props}
    />
  );
}

function NavbarProgress({
  progress,
  className,
}: {
  progress: number;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      data-slot="navbar-progress"
      className={cn(
        "pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] overflow-hidden",
        className,
      )}
    >
      <div
        className="h-full origin-left bg-accent-warm/80 transition-transform duration-[120ms] ease-out motion-reduce:hidden"
        style={{ transform: `scaleX(${Math.max(0, Math.min(1, progress))})` }}
      />
    </div>
  );
}

function NavbarContainer({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="navbar-container"
      className={cn(
        "mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8",
        className,
      )}
      {...props}
    />
  );
}

function NavbarNav({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="navbar-nav"
      className={cn("hidden items-center gap-7 md:flex", className)}
      {...props}
    />
  );
}

type NavbarLinkProps = useRender.ComponentProps<"a"> & {
  active?: boolean;
};

function NavbarLink({
  className,
  active = false,
  render,
  ...props
}: NavbarLinkProps) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        className: cn(
          "relative py-1 text-sm font-medium text-muted-foreground transition-colors duration-[180ms] hover:text-foreground data-active:text-foreground",
          "after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-accent-warm after:transition-transform after:duration-[200ms] after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:scale-x-100 data-active:after:scale-x-100",
          className,
        ),
      },
      props,
    ),
    render,
    state: {
      slot: "navbar-link",
      active,
    },
  });
}

function NavbarActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="navbar-actions"
      className={cn("flex items-center gap-3", className)}
      {...props}
    />
  );
}

export {
  Navbar,
  NavbarActions,
  NavbarContainer,
  NavbarLink,
  NavbarNav,
  NavbarProgress,
};
export type { NavbarLinkProps, NavbarProps };
