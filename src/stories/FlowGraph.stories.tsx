import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { FlowGraph } from "./FlowGraph";

const meta = {
  title: "React Flow/Update Node",
  component: FlowGraph,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof FlowGraph>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: () => <FlowGraph />,
  play: async ({ canvasElement, userEvent }) => {
    const node = canvasElement.querySelector(`.react-flow__node`);

    await expect(node).toBeInTheDocument();

    await userEvent.click(node!);

    await expect(node?.classList).toContain("selected");
  },
};
