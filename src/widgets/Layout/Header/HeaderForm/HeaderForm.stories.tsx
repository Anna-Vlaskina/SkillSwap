import type { Meta, StoryObj } from '@storybook/react-vite';

import { HeaderForm } from './HeaderForm';

const meta = {
  component: HeaderForm,
} satisfies Meta<typeof HeaderForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
