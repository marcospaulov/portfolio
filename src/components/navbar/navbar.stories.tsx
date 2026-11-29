import { Brand, BrandName } from "@components/brand";
import { LanguageToggle } from "@components/language-toggle";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "@ui/button";
import { ArrowUpRight, Menu } from "lucide-react";
import {
  Navbar,
  NavbarActions,
  NavbarContainer,
  NavbarLink,
  NavbarNav,
} from "./navbar";

const meta = {
  title: "Custom/Navbar",
  component: Navbar,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Navbar scrolled>
      <NavbarContainer>
        <Brand href="#inicio">
          <BrandName>
            Marcos Paulo
            <span aria-hidden="true" className="text-accent-warm">
              .
            </span>
          </BrandName>
        </Brand>
        <NavbarNav>
          <NavbarLink href="#projetos" active>
            Projetos
          </NavbarLink>
          <NavbarLink href="#experiencia">Experiência</NavbarLink>
          <NavbarLink href="#sobre">Sobre</NavbarLink>
          <NavbarLink href="#stack">Stack</NavbarLink>
          <NavbarLink href="#contato">Contato</NavbarLink>
        </NavbarNav>
        <NavbarActions>
          <LanguageToggle />
          <Button variant="outline" size="sm" className="hidden sm:inline-flex">
            Currículo
            <ArrowUpRight />
          </Button>
          <Button
            variant="outline"
            size="icon-sm"
            className="md:hidden"
            aria-label="Abrir menu"
          >
            <Menu />
          </Button>
        </NavbarActions>
      </NavbarContainer>
    </Navbar>
  ),
};
