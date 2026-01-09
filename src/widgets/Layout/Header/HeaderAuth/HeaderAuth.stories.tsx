import type { Meta, StoryObj } from '@storybook/react-vite';

import { HeaderAuth } from './HeaderAuth';

const meta = {
  component: HeaderAuth,
} satisfies Meta<typeof HeaderAuth>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    user: {
            name: 'Джон',
            avatar: 'https://i.pravatar.cc/150?u=maria'
        }
  },
};
