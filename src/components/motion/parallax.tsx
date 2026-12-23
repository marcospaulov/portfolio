"use client";

import { cn } from "cn";
import * as React from "react";

interface ParallaxLayerProps extends React.ComponentProps<"div"> {
  /** Vertical scroll offset range in px as the element travels across the viewport. */
  yRange?: number;
  /** Horizontal scroll offset range in px as the element travels across the viewport. */
  xRange?: number;
}

/**
 * GPU-composited scroll parallax layer driven via requestAnimationFrame.
 * Updates DOM transform directly to stay at 60fps with zero React re-renders
 * and respects prefers-reduced-motion automatically.
 */
function ParallaxLayer({
  className,
  yRange = 36,
  xRange = 0,
  style,
  children,
  ...props
}: ParallaxLayerProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) {
      node.style.transform = "";
      return;
    }

    let rafId = 0;

    function update() {
      rafId = 0;
      const el = ref.current;
      if (!el) {
        return;
      }

      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const centerProgress =
        (rect.top + rect.height * 0.5 - viewportHeight * 0.5) /
        (viewportHeight * 0.75);
      const clamped = Math.max(-1.2, Math.min(1.2, centerProgress));

      const tx = clamped * xRange;
      const ty = clamped * yRange;

      el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
    }

    function requestTick() {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(update);
      }
    }

    update();
    window.addEventListener("scroll", requestTick, { passive: true });
    window.addEventListener("resize", requestTick, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", requestTick);
      window.removeEventListener("resize", requestTick);
    };
  }, [xRange, yRange]);

  return (
    <div
      ref={ref}
      data-slot="parallax-layer"
      style={style}
      className={cn(
        "will-change-transform motion-reduce:transform-none motion-reduce:will-change-auto",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

interface HeroParallaxStageProps extends React.ComponentProps<"div"> {}

/**
 * 3-plane 2.5D hero stadium container that drives CSS variables (--px, --py, --sp)
 * smoothly on pointer movement (fine pointers only) and vertical scroll.
 */
function HeroParallaxStage({
  className,
  children,
  ...props
}: HeroParallaxStageProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) {
      node.style.setProperty("--px", "0");
      node.style.setProperty("--py", "0");
      node.style.setProperty("--sp", "0");
      return;
    }

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let scrollProgress = 0;
    let rafId = 0;

    function computeScrollProgress() {
      const el = ref.current;
      if (!el) {
        return 0;
      }
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight || 1;
      const raw = (viewportH * 0.25 - rect.top) / (viewportH * 0.9);
      return Math.max(-0.4, Math.min(1.2, raw));
    }

    function tick() {
      rafId = 0;
      const el = ref.current;
      if (!el) {
        return;
      }

      currentX += (targetX - currentX) * 0.1;
      currentY += (targetY - currentY) * 0.1;
      scrollProgress = computeScrollProgress();

      el.style.setProperty("--px", currentX.toFixed(4));
      el.style.setProperty("--py", currentY.toFixed(4));
      el.style.setProperty("--sp", scrollProgress.toFixed(4));

      if (
        Math.abs(targetX - currentX) > 0.002 ||
        Math.abs(targetY - currentY) > 0.002
      ) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function scheduleTick() {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function handlePointerMove(event: PointerEvent) {
      const el = ref.current;
      if (!el) {
        return;
      }
      const rect = el.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
      scheduleTick();
    }

    function handlePointerLeave() {
      targetX = 0;
      targetY = 0;
      scheduleTick();
    }

    scrollProgress = computeScrollProgress();
    node.style.setProperty("--px", "0");
    node.style.setProperty("--py", "0");
    node.style.setProperty("--sp", scrollProgress.toFixed(4));

    window.addEventListener("scroll", scheduleTick, { passive: true });
    window.addEventListener("resize", scheduleTick, { passive: true });
    if (isFinePointer) {
      node.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      });
      node.addEventListener("pointerleave", handlePointerLeave, {
        passive: true,
      });
    }

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleTick);
      window.removeEventListener("resize", scheduleTick);
      if (isFinePointer) {
        node.removeEventListener("pointermove", handlePointerMove);
        node.removeEventListener("pointerleave", handlePointerLeave);
      }
    };
  }, []);

  return (
    <div
      ref={ref}
      data-slot="hero-parallax-stage"
      style={
        {
          "--px": 0,
          "--py": 0,
          "--sp": 0,
        } as React.CSSProperties
      }
      className={cn("relative", className)}
      {...props}
    >
      {children}
    </div>
  );
}

interface OrbitalPathProps {
  className?: string;
}

/**
 * Hand-drawn-feel Light Signal Orange (#F37338) orbital arc connecting
 * circular project portraits across desktop viewports.
 * Traces progressively on scroll and stays fully visible under reduced motion.
 */
function OrbitalPath({ className }: OrbitalPathProps) {
  const svgRef = React.useRef<SVGSVGElement>(null);
  const pathRef = React.useRef<SVGPathElement>(null);

  React.useEffect(() => {
    const svg = svgRef.current;
    const path = pathRef.current;
    if (!svg || !path) {
      return;
    }

    const totalLength = path.getTotalLength();
    path.style.strokeDasharray = `${totalLength}`;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) {
      path.style.strokeDashoffset = "0";
      return;
    }

    let rafId = 0;

    function update() {
      rafId = 0;
      const el = svgRef.current;
      const stroke = pathRef.current;
      if (!el || !stroke) {
        return;
      }

      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight || 1;
      const progress = Math.max(
        0.18,
        Math.min(1, (viewportH * 0.85 - rect.top) / (viewportH * 0.85)),
      );
      stroke.style.strokeDashoffset = `${(totalLength * (1 - progress)).toFixed(1)}`;
    }

    function requestTick() {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(update);
      }
    }

    update();
    window.addEventListener("scroll", requestTick, { passive: true });
    window.addEventListener("resize", requestTick, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", requestTick);
      window.removeEventListener("resize", requestTick);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      viewBox="0 0 1200 540"
      fill="none"
      preserveAspectRatio="none"
      className={cn("pointer-events-none select-none", className)}
    >
      <path
        ref={pathRef}
        d="M -40 165 C 185 38, 425 22, 610 175 C 780 315, 965 385, 1245 250"
        stroke="var(--accent-warm)"
        strokeWidth="1.5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      <circle
        cx="610"
        cy="175"
        r="3.5"
        fill="var(--accent-warm)"
        opacity="0.7"
      />
    </svg>
  );
}

export { HeroParallaxStage, OrbitalPath, ParallaxLayer };
export type { HeroParallaxStageProps, OrbitalPathProps, ParallaxLayerProps };
