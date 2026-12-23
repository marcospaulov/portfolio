"use client";

import { Tabs, TabsList, TabsTrigger } from "@ui/tabs";
import { cn } from "cn";
import type * as React from "react";

type Locale = "pt" | "en";

type LanguageToggleProps = Omit<
  React.ComponentProps<typeof Tabs>,
  "value" | "defaultValue" | "onValueChange"
> & {
  value?: Locale;
  defaultValue?: Locale;
  onValueChange?: (locale: Locale) => void;
  tone?: "light" | "dark";
};

function LanguageToggle({
  className,
  value,
  defaultValue = "pt",
  onValueChange,
  tone = "light",
  children,
  ...props
}: LanguageToggleProps) {
  return (
    <Tabs
      data-slot="language-toggle"
      data-tone={tone}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(nextValue) => {
        if (nextValue === "pt" || nextValue === "en") {
          onValueChange?.(nextValue);
        }
      }}
      className={cn("inline-flex", className)}
      {...props}
    >
      <TabsList
        className={cn(
          "h-10 rounded-full p-1 text-sm",
          tone === "dark"
            ? "border border-white/30 bg-transparent text-white/75"
            : "border border-border bg-background text-muted-foreground",
        )}
      >
        {children ?? (
          <>
            <LanguageToggleItem value="pt" tone={tone}>
              PT
            </LanguageToggleItem>
            <LanguageToggleItem value="en" tone={tone}>
              EN
            </LanguageToggleItem>
          </>
        )}
      </TabsList>
    </Tabs>
  );
}

type LanguageToggleItemProps = Omit<
  React.ComponentProps<typeof TabsTrigger>,
  "value"
> & {
  value: Locale;
  tone?: "light" | "dark";
};

function LanguageToggleItem({
  className,
  tone = "light",
  ...props
}: LanguageToggleItemProps) {
  return (
    <TabsTrigger
      data-slot="language-toggle-item"
      className={cn(
        "rounded-full px-3 py-1 text-sm font-medium tracking-[-0.01em]",
        tone === "dark"
          ? "text-white/75 hover:text-white data-active:bg-white data-active:text-surface-ink data-active:hover:text-surface-ink"
          : "text-muted-foreground hover:text-foreground data-active:bg-primary data-active:text-primary-foreground data-active:shadow-none data-active:hover:text-primary-foreground",
        className,
      )}
      {...props}
    />
  );
}

export { LanguageToggle, LanguageToggleItem };
export type { LanguageToggleItemProps, LanguageToggleProps, Locale };
