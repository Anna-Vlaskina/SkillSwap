import type { Meta, StoryObj } from '@storybook/react-vite';

import { Text } from './Text';

const meta = {
  component: Text,
} satisfies Meta<typeof Text>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Текст',
    color: '#000000',
    as: 'p',
    variant: 'caption',
    align: 'justify',
    weight: 'normal',
    truncate: false,
    maxLines: 0,
  },
};
