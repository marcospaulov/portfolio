import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./button";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./dialog";

const meta = {
  title: "UI/Dialog",
  component: Dialog,
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger render={<Button variant="default" />}>
        Abrir modal
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Detalhes do projeto</DialogTitle>
          <DialogDescription>
            Modal editorial centrado seguindo o sistema Warm Editorial Cream.
          </DialogDescription>
        </DialogHeader>
        <DialogBody>
          <p className="type-body text-muted-foreground">
            Conteúdo principal com rolagem independente, raio editorial de 40px
            e fechamento acessível via teclado ou backdrop.
          </p>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" size="sm" />}>
            Fechar
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

export const LongScrollContent: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        Abrir conteúdo extenso
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Documentação completa</DialogTitle>
          <DialogDescription>
            Exemplo de rolagem interna mantendo cabeçalho e rodapé fixos.
          </DialogDescription>
        </DialogHeader>
        <DialogBody className="space-y-4">
          {Array.from({ length: 12 }, (_, idx) => (
            <p
              key={`paragraph-${idx + 1}`}
              className="type-body text-muted-foreground"
            >
              Bloco {idx + 1}: Esta área permite a leitura confortável de
              documentos extensos como arquivos README diretamente no portfólio.
            </p>
          ))}
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button variant="default" size="sm" />}>
            Concluir leitura
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};
