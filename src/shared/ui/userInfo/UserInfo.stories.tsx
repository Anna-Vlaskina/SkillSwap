import type { Meta, StoryObj } from '@storybook/react';
import { UserInfo } from './UserInfo';

const meta = {
  title: 'Molecules/UserInfo',
  component: UserInfo,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof UserInfo>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    user: {
      name: 'Иван',
      age: 34,
      location: 'Санкт-Петербург',
      avatar: 'https://i.pravatar.cc/300?img=7', 
    },
  },
};

export const WithoutAvatar: Story = {
  args: {
    user: {
      name: 'Иван Иванов',
      age: 25,
      location: 'Москва',
      avatar: '',
    },
  },
};