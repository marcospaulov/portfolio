import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Brand, BrandName, BrandTagline, BrandText } from "./brand";

const meta = {
  title: "Custom/Brand",
  component: Brand,
  argTypes: {
    size: {
      control: "select",
      options: ["default", "sm"],
    },
  },
} satisfies Meta<typeof Brand>;

export default meta;
type Story = StoryObj<typeof meta>;

export const HeaderBrand: Story = {
  render: () => (
    <Brand href="#inicio" size="default">
      <BrandName>
        Marcos Paulo
        <span aria-hidden="true" className="text-accent-warm">
          .
        </span>
      </BrandName>
    </Brand>
  ),
};

export const FooterBrand: Story = {
  render: () => (
    <Brand href="#inicio" size="sm">
      <BrandText>
        <BrandName>
          Marcos Paulo
          <span aria-hidden="true" className="text-accent-warm">
            .
          </span>
        </BrandName>
        <span className="text-border-strong">/</span>
        <BrandTagline>Desenvolvedor Full Stack</BrandTagline>
      </BrandText>
    </Brand>
  ),
};
