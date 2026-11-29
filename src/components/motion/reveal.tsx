"use client";

import { cn } from "cn";
import * as React from "react";

interface RevealProps extends React.ComponentProps<"div"> {
  /** Stagger delay in milliseconds (0-400ms recommended). */
  delay?: number;
  /** Vertical offset in pixels before settling into place. */
  y?: number;
}

function Reveal({
  className,
  delay = 0,
  y = 16,
  style,
  children,
  ...props
}: RevealProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [visible, setVisible] = React.useState(true);

  React.useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) {
      setVisible(true);
      return;
    }

    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94) {
      setVisible(true);
      return;
    }

    setVisible(false);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -32px 0px",
      },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-slot="reveal"
      data-visible={visible || undefined}
      style={{
        ...style,
        transitionDelay: visible && delay > 0 ? `${delay}ms` : undefined,
        transform: visible
          ? "translate3d(0, 0, 0)"
          : `translate3d(0, ${y}px, 0)`,
      }}
      className={cn(
        "transition-[transform,opacity] duration-[560ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:transition-none",
        visible ? "opacity-100" : "opacity-0",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export { Reveal };
export type { RevealProps };
