import type { Meta, StoryObj } from "@storybook/react";
import Test from "@/components/Test";

const meta = {
  title: "Example/Test",
  component: Test,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    primaryText: {
      control: { type: "text" },
      description: "Primary heading text",
    },
    secondaryText: {
      control: { type: "text" },
      description: "Secondary heading text",
    },
    buttonText: {
      control: { type: "text" },
      description: "Button text",
    },
    onButtonClick: {
      action: "clicked",
      description: "Optional click handler for the button",
    },
    className: {
      control: { type: "text" },
      description: "Additional class names for the container",
    },
  },
} satisfies Meta<typeof Test>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shows the component with default values as used in the codebase */
export const Default: Story = {
  args: {
    primaryText: "edit text",
    secondaryText: "edit text",
    buttonText: "Continue",
  },
};

/** Demonstrates how the component looks with meaningful content */
export const CustomContent: Story = {
  args: {
    primaryText: "Welcome to our",
    secondaryText: "amazing platform",
    buttonText: "Get Started",
  },
};

/** Shows how the component handles longer text content */
export const LongText: Story = {
  args: {
    primaryText: "This is a much longer primary heading text",
    secondaryText: "And this is also a longer secondary heading",
    buttonText: "Continue with Process",
  },
};
