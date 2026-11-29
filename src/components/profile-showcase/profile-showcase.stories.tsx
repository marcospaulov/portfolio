import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Badge } from "@ui/badge";
import Image from "next/image";
import {
  ProfileShowcase,
  ProfileShowcaseCaption,
  ProfileShowcaseFrame,
  ProfileShowcaseScrim,
} from "./profile-showcase";

const meta = {
  title: "Custom/ProfileShowcase",
  component: ProfileShowcase,
} satisfies Meta<typeof ProfileShowcase>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="p-8">
      <ProfileShowcase>
        <ProfileShowcaseFrame>
          <Image
            src="/Classic Black-Tie Studio Portrait.png"
            alt="Marcos Paulo Vimieiro"
            fill
            className="object-cover object-top"
          />
          <ProfileShowcaseScrim />
          <ProfileShowcaseCaption>
            <span className="font-mono text-sm text-muted-foreground">
              @marcospaulov
            </span>
            <Badge variant="copper">Full Stack</Badge>
          </ProfileShowcaseCaption>
        </ProfileShowcaseFrame>
      </ProfileShowcase>
    </div>
  ),
};
