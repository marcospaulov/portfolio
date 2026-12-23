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
        "pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-6",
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
        "pointer-events-none mx-auto mt-1.5 h-[2px] max-w-[1160px] overflow-hidden rounded-full px-8",
        className,
      )}
    >
      <div
        className="h-full origin-left rounded-full bg-accent-warm transition-transform duration-[120ms] ease-out motion-reduce:hidden"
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
        "pointer-events-auto mx-auto flex h-15 max-w-[1240px] items-center justify-between gap-2 rounded-full border border-border/80 bg-surface-container/95 px-3.5 shadow-pill backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-[68px] sm:gap-4 sm:px-8 lg:px-10",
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
      className={cn("hidden items-center gap-7 md:flex lg:gap-10", className)}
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
          "relative py-1.5 text-base leading-none font-medium tracking-[-0.03em] text-foreground/75 transition-colors duration-[180ms] hover:text-foreground data-active:text-foreground",
          "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:origin-left after:scale-x-0 after:rounded-full after:bg-accent-warm after:transition-transform after:duration-[200ms] after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:scale-x-100 data-active:after:scale-x-100",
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
      className={cn("flex items-center gap-2 sm:gap-3", className)}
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
