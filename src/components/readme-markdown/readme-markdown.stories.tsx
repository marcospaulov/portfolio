import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ReadmeMarkdown } from "./readme-markdown";

const sampleReadme = `# FisioLink

Plataforma SaaS para agendamento e controle de atendimentos clínicos.

> Construído com NestJS, Next.js e Supabase em arquitetura multi-tenant.

## Stack principal

| Camada | Tecnologia |
| :--- | :--- |
| Front-end | Next.js + TypeScript |
| Back-end | NestJS + REST |
| Banco | Supabase Postgres |

## Como executar

\`\`\`bash
pnpm install
pnpm dev
\`\`\`

- [x] Autenticação multi-tenant
- [x] Agenda clínica com confirmação
- [ ] Relatórios financeiros
`;

const meta = {
  title: "Domain/ReadmeMarkdown",
  component: ReadmeMarkdown,
  args: {
    content: sampleReadme,
    owner: "marcospaulov",
    repo: "fisiolink",
    defaultBranch: "main",
  },
} satisfies Meta<typeof ReadmeMarkdown>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
