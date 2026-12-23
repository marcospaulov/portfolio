import type { Preview } from "@storybook/nextjs-vite";
import "../src/app/globals.css";

const preview: Preview = {
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    backgrounds: {
      options: {
        canvasCream: { name: "Canvas Cream", value: "#f3f0ee" },
        liftedCream: { name: "Lifted Cream", value: "#fcfbfa" },
        warmInk: { name: "Warm Ink (Dark)", value: "#121110" },
        inkBlack: { name: "Ink Black", value: "#141413" },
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
    backgrounds: { value: "canvasCream" },
  },
};

export default preview;
