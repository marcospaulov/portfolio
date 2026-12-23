import { LocaleProvider } from "@components/layout";
import type { GitHubRepo } from "@lib/github";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "@ui/button";
import * as React from "react";
import { ProjectReadmeModal } from "./project-readme-modal";

const sampleRepo: GitHubRepo = {
  id: 101,
  name: "fisiolink",
  fullName: "marcospaulov/fisiolink",
  owner: "marcospaulov",
  description:
    "Plataforma completa para agendamento e controle de atendimentos clínicos com NestJS, Next.js e Supabase.",
  htmlUrl: "https://github.com/marcospaulov/fisiolink",
  homepage: "https://fisiolink.vercel.app",
  language: "TypeScript",
  topics: ["nestjs", "nextjs", "supabase", "saas"],
  stargazersCount: 12,
  forksCount: 2,
  defaultBranch: "main",
  isFork: false,
  isArchived: false,
  createdAt: "2025-01-10T10:00:00Z",
  updatedAt: "2026-03-14T15:30:00Z",
  pushedAt: "2026-03-14T15:30:00Z",
};

const meta = {
  title: "Domain/ProjectReadmeModal",
  component: ProjectReadmeModal,
  decorators: [
    (Story) => (
      <LocaleProvider>
        <Story />
      </LocaleProvider>
    ),
  ],
} satisfies Meta<typeof ProjectReadmeModal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithReadme: Story = {
  args: {
    repo: sampleRepo,
    open: false,
    onOpenChange: () => {},
  },
  render: () => {
    const [open, setOpen] = React.useState(true);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Abrir README</Button>
        <ProjectReadmeModal
          repo={sampleRepo}
          open={open}
          onOpenChange={setOpen}
          initialReadme={{
            status: "ok",
            owner: "marcospaulov",
            repo: "fisiolink",
            defaultBranch: "main",
            readmePath: "README.md",
            htmlUrl: "https://github.com/marcospaulov/fisiolink#readme",
            content:
              "# FisioLink\n\nSistema de agendamentos clínicos em arquitetura multi-tenant.\n\n## Stack\n\n- NestJS\n- Next.js\n- Supabase\n",
          }}
        />
      </>
    );
  },
};

export const MissingReadme: Story = {
  args: {
    repo: sampleRepo,
    open: false,
    onOpenChange: () => {},
  },
  render: () => {
    const [open, setOpen] = React.useState(true);
    return (
      <>
        <Button variant="outline" onClick={() => setOpen(true)}>
          Abrir sem README
        </Button>
        <ProjectReadmeModal
          repo={sampleRepo}
          open={open}
          onOpenChange={setOpen}
          initialReadme={{
            status: "not_found",
            owner: "marcospaulov",
            repo: "fisiolink",
            htmlUrl: "https://github.com/marcospaulov/fisiolink",
          }}
        />
      </>
    );
  },
};
