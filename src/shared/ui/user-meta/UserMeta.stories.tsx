import type { Meta, StoryObj } from '@storybook/react';
import { UserMeta } from './UserMeta';
import type { UserMetaProps } from './types';

const meta: Meta<UserMetaProps> = {
  title: 'Shared/UserMeta',
  component: UserMeta,
  args: {
    size: 'sm',
    city: 'Moscow',
    age: 28,
    separator: ', ',
  },
};

export default meta;
type Story = StoryObj<UserMetaProps>;

export const Default: Story = {};

export const AnotherCity: Story = {
  args: {
    city: 'Saint Petersburg',
    age: 21,
  },
};

export const CustomSeparator: Story = {
  args: {
    city: 'Kazan',
    age: 45,
    separator: ' | ',
  },
};
