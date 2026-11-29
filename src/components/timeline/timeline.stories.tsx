import { PulseDot, StatusBadge } from "@components/status-badge";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  Timeline,
  TimelineCard,
  TimelineContent,
  TimelineDescription,
  TimelineDot,
  TimelineItem,
  TimelinePeriod,
  TimelineTitle,
} from "./timeline";

const meta = {
  title: "Custom/Timeline",
  component: Timeline,
  parameters: {
    layout: "padded",
  },
} satisfies Meta<typeof Timeline>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CareerJourney: Story = {
  render: () => (
    <Timeline>
      <TimelineItem side="left" highlighted>
        <TimelineDot />
        <TimelineContent>
          <TimelineCard>
            <TimelinePeriod>
              <StatusBadge className="rounded px-2.5 py-0.5 font-mono text-sm">
                <PulseDot tone="copper" size="sm" />
                Abr 2025 a Abr 2026
              </StatusBadge>
            </TimelinePeriod>
            <TimelineTitle>
              Pós-graduação em Engenharia de Software
            </TimelineTitle>
            <TimelineDescription>
              Especialização Lato Sensu pela PUC Minas focada em arquitetura,
              qualidade de código e sistemas escaláveis.
            </TimelineDescription>
          </TimelineCard>
        </TimelineContent>
      </TimelineItem>

      <TimelineItem side="right">
        <TimelineDot />
        <TimelineContent>
          <TimelineCard>
            <TimelinePeriod>Mai 2024 a Fev 2025</TimelinePeriod>
            <TimelineTitle>Certa Soluções</TimelineTitle>
            <TimelineDescription>
              Automação de backups com PowerShell e Bash, reduzindo o tempo de
              restauração e aumentando a eficiência operacional.
            </TimelineDescription>
          </TimelineCard>
        </TimelineContent>
      </TimelineItem>

      <TimelineItem side="left">
        <TimelineDot />
        <TimelineContent>
          <TimelineCard>
            <TimelinePeriod>Dez 2023 a Jan 2024</TimelinePeriod>
            <TimelineTitle>Addebitare Capital S.A.</TimelineTitle>
            <TimelineDescription>
              Desenvolvimento de aplicações web corporativas com React,
              TypeScript, Vite e Material UI integradas a APIs REST.
            </TimelineDescription>
          </TimelineCard>
        </TimelineContent>
      </TimelineItem>
    </Timeline>
  ),
};
