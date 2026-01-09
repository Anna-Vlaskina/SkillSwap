import type { Meta, StoryObj } from '@storybook/react-vite';

import { HeaderUnauth } from './HeaderUnauth';

const meta = {
  component: HeaderUnauth,
} satisfies Meta<typeof HeaderUnauth>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
