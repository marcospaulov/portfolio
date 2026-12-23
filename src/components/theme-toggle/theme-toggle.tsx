"use client";

import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cn } from "cn";
import { Moon, Sun } from "lucide-react";

type ThemeToggleTone = "light" | "dark";

interface ThemeToggleProps extends Omit<ButtonPrimitive.Props, "children"> {
  /** Optional explicit theme override (useful in Storybook previews). When omitted, icon visibility follows the root `.dark` class to prevent hydration flicker. */
  theme?: "light" | "dark";
  tone?: ThemeToggleTone;
  label?: string;
}

function ThemeToggle({
  className,
  theme,
  tone = "light",
  label = "Alternar tema",
  ...props
}: ThemeToggleProps) {
  const isControlled = theme !== undefined;
  const isDark = theme === "dark";

  return (
    <ButtonPrimitive
      data-slot="theme-toggle"
      data-tone={tone}
      aria-label={label}
      title={label}
      className={cn(
        "relative inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-[background-color,border-color,color,transform] duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] outline-none select-none active:scale-[0.95] focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-offset-2 sm:size-10",
        tone === "dark"
          ? "border-white/30 bg-transparent text-white/85 hover:border-white hover:bg-white hover:text-surface-ink focus-visible:ring-offset-surface-ink"
          : "border-border bg-background text-foreground hover:border-primary hover:bg-surface-container focus-visible:ring-offset-background",
        className,
      )}
      {...props}
    >
      <Moon
        aria-hidden="true"
        className={cn(
          "size-[18px] transition-[transform,opacity] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          isControlled
            ? isDark
              ? "scale-0 -rotate-90 opacity-0"
              : "scale-100 rotate-0 opacity-100"
            : "scale-100 rotate-0 opacity-100 dark:scale-0 dark:-rotate-90 dark:opacity-0",
        )}
      />
      <Sun
        aria-hidden="true"
        className={cn(
          "absolute size-[18px] transition-[transform,opacity] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          isControlled
            ? isDark
              ? "scale-100 rotate-0 opacity-100"
              : "scale-0 rotate-90 opacity-0"
            : "scale-0 rotate-90 opacity-0 dark:scale-100 dark:rotate-0 dark:opacity-100",
        )}
      />
    </ButtonPrimitive>
  );
}

export { ThemeToggle };
export type { ThemeToggleProps, ThemeToggleTone };
