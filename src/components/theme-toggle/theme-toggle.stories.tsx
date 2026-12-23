import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import * as React from "react";
import { ThemeToggle } from "./theme-toggle";

const meta = {
  title: "Custom/ThemeToggle",
  component: ThemeToggle,
  argTypes: {
    theme: {
      control: "select",
      options: ["light", "dark"],
    },
    tone: {
      control: "select",
      options: ["light", "dark"],
    },
  },
} satisfies Meta<typeof ThemeToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const LightMode: Story = {
  args: {
    theme: "light",
    tone: "light",
    label: "Ativar tema escuro",
  },
};

export const DarkMode: Story = {
  args: {
    theme: "dark",
    tone: "light",
    label: "Ativar tema claro",
  },
};

export const DarkFooterTone: Story = {
  render: () => (
    <div className="rounded-[20px] bg-surface-ink p-6">
      <ThemeToggle theme="dark" tone="dark" label="Ativar tema claro" />
    </div>
  ),
};

export const Interactive: Story = {
  render: () => {
    const [mode, setMode] = React.useState<"light" | "dark">("light");
    return (
      <ThemeToggle
        theme={mode}
        label={mode === "dark" ? "Ativar tema claro" : "Ativar tema escuro"}
        onClick={() => setMode((prev) => (prev === "dark" ? "light" : "dark"))}
      />
    );
  },
};
