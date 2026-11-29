import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import {
  InfoRow,
  InfoRowBody,
  InfoRowIcon,
  InfoRowLabel,
  InfoRowValue,
} from "./info-row";

const meta = {
  title: "Custom/InfoRow",
  component: InfoRow,
} satisfies Meta<typeof InfoRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ContactChannels: Story = {
  render: () => (
    <div className="w-80 space-y-3">
      <InfoRow
        render={(props) => (
          <a
            {...props}
            href="https://wa.me/5532999615269"
            target="_blank"
            rel="noreferrer"
          >
            {props.children}
          </a>
        )}
      >
        <InfoRowIcon tone="emerald">
          <Phone />
        </InfoRowIcon>
        <InfoRowBody>
          <InfoRowLabel>WhatsApp direto</InfoRowLabel>
          <InfoRowValue>+55 (32) 99961-5269</InfoRowValue>
        </InfoRowBody>
      </InfoRow>

      <InfoRow>
        <InfoRowIcon tone="copper">
          <Clock />
        </InfoRowIcon>
        <InfoRowBody>
          <InfoRowLabel>Retorno</InfoRowLabel>
          <InfoRowValue>Costumo responder no mesmo dia</InfoRowValue>
        </InfoRowBody>
      </InfoRow>

      <InfoRow
        render={(props) => (
          <a {...props} href="mailto:marcospvs96@gmail.com">
            {props.children}
          </a>
        )}
      >
        <InfoRowIcon tone="copper">
          <Mail />
        </InfoRowIcon>
        <InfoRowBody>
          <InfoRowLabel>E-mail</InfoRowLabel>
          <InfoRowValue>marcospvs96@gmail.com</InfoRowValue>
        </InfoRowBody>
      </InfoRow>

      <InfoRow>
        <InfoRowIcon tone="muted">
          <MapPin />
        </InfoRowIcon>
        <InfoRowBody>
          <InfoRowLabel>Localização</InfoRowLabel>
          <InfoRowValue>Guiricema, MG, Brasil</InfoRowValue>
        </InfoRowBody>
      </InfoRow>
    </div>
  ),
};
