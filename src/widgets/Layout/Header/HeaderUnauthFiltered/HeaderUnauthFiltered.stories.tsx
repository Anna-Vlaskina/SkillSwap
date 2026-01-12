import type { Meta, StoryObj } from '@storybook/react-vite';

import { HeaderUnauthFiltered } from './HeaderUnauthFiltered';

const meta = {
  component: HeaderUnauthFiltered,
} satisfies Meta<typeof HeaderUnauthFiltered>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
