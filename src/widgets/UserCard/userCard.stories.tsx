import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router-dom';
import UserCard from './userCard';
import { UserCardProps } from './type';

const meta: Meta<typeof UserCard> = {
  title: 'Components/UserCard',
  component: UserCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  decorators: [
    Story => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof UserCard>;

const mockUser: UserCardProps['user'] = {
  id: 1,
  name: 'Анна Петрова',
  avatarUrl: 'https://example.com/avatar.jpg',
  title: 'Frontend Developer',
  rating: 4.8,
  reviewsCount: 12,
  age: 28,
  location: 'Москва',
  isLiked: false,
};

const mockUserLiked: UserCardProps['user'] = {
  ...mockUser,
  id: 2,
  name: 'Дмитрий Иванов',
  isLiked: true,
};

// Дефолтная история
export const Default: Story = {
  args: {
    user: mockUser,
  },
};

// История с лайком
export const Liked: Story = {
  args: {
    user: mockUserLiked,
  },
};
