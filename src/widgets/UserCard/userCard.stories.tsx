import React from 'react';
import { Meta, StoryObj } from '@storybook/react';
import UserCard from './userCard';
import { mockUser } from './mockUser';

const meta: Meta<typeof UserCard> = {
  title: 'Components/UserCard',
  component: UserCard,
};

export default meta;
type Story = StoryObj<typeof UserCard>;

export const Default: Story = {
  args: {
    user: mockUser,
  },
};
