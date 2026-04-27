import type { Preview } from "@storybook/react";
import "../app/globals.css";

const preview: Preview = {
  parameters: {
    backgrounds: {
      default: "app",
      values: [
        { name: "app",     value: "var(--bg-brand-weak)" },
        { name: "surface", value: "var(--bg-layer-default)" },
        { name: "muted",   value: "var(--bg-neutral-muted)" },
        { name: "dark",    value: "var(--gray-1000)" },
      ],
    },
    options: {
      storySort: {
        order: ["Foundations", "Atoms", "Molecules", "Organisms"],
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
};

export default preview;
