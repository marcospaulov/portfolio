import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";

const meta = {
  title: "UI/Tabs",
  component: Tabs,
  argTypes: {
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
    },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="frontend" className="w-96">
      <TabsList>
        <TabsTrigger value="frontend">Frontend</TabsTrigger>
        <TabsTrigger value="backend">Backend</TabsTrigger>
        <TabsTrigger value="devops">Cloud</TabsTrigger>
      </TabsList>
      <TabsContent value="frontend" className="p-2 text-muted-foreground">
        React, Next.js, TypeScript e Material UI para interfaces responsivas.
      </TabsContent>
      <TabsContent value="backend" className="p-2 text-muted-foreground">
        APIs com Node.js, NestJS, Java e Spring para sistemas multi-tenant.
      </TabsContent>
      <TabsContent value="devops" className="p-2 text-muted-foreground">
        Docker, AWS, Supabase e CI/CD com GitHub Actions.
      </TabsContent>
    </Tabs>
  ),
};

export const Segmented: Story = {
  render: () => (
    <Tabs defaultValue="whatsapp" className="w-96">
      <TabsList variant="segmented">
        <TabsTrigger value="whatsapp">WhatsApp</TabsTrigger>
        <TabsTrigger value="email">E-mail</TabsTrigger>
      </TabsList>
      <TabsContent value="whatsapp" className="p-2 text-muted-foreground">
        Contato direto pelo WhatsApp com retorno rápido.
      </TabsContent>
      <TabsContent value="email" className="p-2 text-muted-foreground">
        Envio estruturado por e-mail profissional.
      </TabsContent>
    </Tabs>
  ),
};

export const Line: Story = {
  render: () => (
    <Tabs defaultValue="projetos" className="w-96">
      <TabsList variant="line">
        <TabsTrigger value="projetos">Projetos</TabsTrigger>
        <TabsTrigger value="experiencia">Experiência</TabsTrigger>
        <TabsTrigger value="formacao">Formação</TabsTrigger>
      </TabsList>
      <TabsContent value="projetos" className="p-2 text-muted-foreground">
        FisioLink e React AI Documentation Agent.
      </TabsContent>
      <TabsContent value="experiencia" className="p-2 text-muted-foreground">
        Certa Soluções e Addebitare Capital S.A.
      </TabsContent>
      <TabsContent value="formacao" className="p-2 text-muted-foreground">
        UNIFAGOC, PUC Minas e English Live.
      </TabsContent>
    </Tabs>
  ),
};

export const Vertical: Story = {
  render: () => (
    <Tabs defaultValue="perfil" orientation="vertical" className="w-96">
      <TabsList>
        <TabsTrigger value="perfil">Perfil</TabsTrigger>
        <TabsTrigger value="stack">Stack</TabsTrigger>
        <TabsTrigger value="contato">Contato</TabsTrigger>
      </TabsList>
      <TabsContent value="perfil" className="p-2 text-muted-foreground">
        Desenvolvedor full stack com foco em Node.js, Java e React.
      </TabsContent>
      <TabsContent value="stack" className="p-2 text-muted-foreground">
        TypeScript, NestJS, Next.js, Python, Docker e AWS.
      </TabsContent>
      <TabsContent value="contato" className="p-2 text-muted-foreground">
        Guiricema, MG, disponível para oportunidades remotas.
      </TabsContent>
    </Tabs>
  ),
};
