import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { Button } from "./button";

const meta = {
  title: "UI/Button",
  component: Button,
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "outline",
        "secondary",
        "ghost",
        "satellite",
        "signal",
        "destructive",
        "link",
      ],
    },
    size: {
      control: "select",
      options: [
        "default",
        "xs",
        "sm",
        "lg",
        "icon",
        "icon-xs",
        "icon-sm",
        "icon-lg",
      ],
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    variant: "default",
    children: (
      <>
        Ver projetos
        <ArrowRight />
      </>
    ),
  },
};

export const Outline: Story = {
  args: {
    variant: "outline",
    children: "Currículo",
  },
};

export const Satellite: Story = {
  args: {
    variant: "satellite",
    size: "icon-lg",
    "aria-label": "Ver no GitHub",
    children: <ArrowUpRight />,
  },
};

export const WithIcon: Story = {
  args: {
    variant: "default",
    size: "sm",
    children: (
      <>
        <Download />
        Baixar currículo
      </>
    ),
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="default">Ink Pill</Button>
      <Button variant="outline">Outlined Pill</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="satellite" size="icon-lg" aria-label="Satellite CTA">
        <ArrowUpRight />
      </Button>
      <Button variant="signal">Signal</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
};
