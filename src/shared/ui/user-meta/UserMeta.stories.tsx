import type { Meta, StoryObj } from '@storybook/react';
import { UserMeta } from './UserMeta';
import type { UserMetaProps } from './types';

const meta: Meta<UserMetaProps> = {
  title: 'Shared/UserMeta',
  component: UserMeta,
  args: {
    size: 'sm',
  },
};

export default meta;
type Story = StoryObj<UserMetaProps>;

export const Default: Story = {
  args: {
    city: 'Санкт-Петербург',
    age: 34,
  },
};

export const AnotherCity: Story = {
  args: {
    city: 'Казань',
    age: 21,
  },
};

export const CustomSeparator: Story = {
  args: {
    city: 'Москва',
    age: 45,
    separator: ' — ',
  },
};
