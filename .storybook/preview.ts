import type { Preview } from "@storybook/nextjs-vite";
import "../src/app/globals.css";

const preview: Preview = {
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    backgrounds: {
      options: {
        obsidian: { name: "Obsidian Studio", value: "#0a0a0c" },
        surface: { name: "Surface", value: "#111114" },
        container: { name: "Surface Container", value: "#16161a" },
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  initialGlobals: {
    backgrounds: { value: "obsidian" },
  },
};

export default preview;
