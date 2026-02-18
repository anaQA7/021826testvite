import type { Meta, StoryObj } from '@storybook/react';
import DeepDive from '@/tempobook/pages/untitled-page-8468a071/DeepDive-dfd5f225';

const meta = {
  title: 'Pages/DeepDive',
  component: DeepDive,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof DeepDive>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
