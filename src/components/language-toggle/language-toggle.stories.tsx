import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LanguageToggle } from "./language-toggle";

const meta = {
  title: "Custom/LanguageToggle",
  component: LanguageToggle,
  argTypes: {
    tone: {
      control: "select",
      options: ["light", "dark"],
    },
  },
} satisfies Meta<typeof LanguageToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    defaultValue: "pt",
    tone: "light",
  },
};

export const EnglishSelected: Story = {
  args: {
    defaultValue: "en",
    tone: "light",
  },
};

export const DarkFooterTone: Story = {
  render: () => (
    <div className="rounded-[20px] bg-surface-ink p-6">
      <LanguageToggle defaultValue="pt" tone="dark" />
    </div>
  ),
};
