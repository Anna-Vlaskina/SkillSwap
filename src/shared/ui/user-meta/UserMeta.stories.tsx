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
    ageText: '34 года',
  },
};

export const AnotherCity: Story = {
  args: {
    city: 'Казань',
    ageText: '21 год',
  },
};

export const CustomSeparator: Story = {
  args: {
    city: 'Москва',
    ageText: '45 лет',
    separator: ' — ',
  },
};
