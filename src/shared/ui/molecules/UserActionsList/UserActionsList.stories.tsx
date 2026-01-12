import type { Meta, StoryObj } from '@storybook/react-vite';
import { UserActionsList } from './UserActionsList';

const meta = {
  title: 'Molecules/UserActionsList',
  component: UserActionsList,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    activeId: {
      control: 'select',
      options: ['requests', 'exchanges', 'favorites', 'skills', 'profile', undefined],
    },
    onSelect: { action: 'selected' },
  },
} satisfies Meta<typeof UserActionsList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    activeId: undefined,
  },
};

export const WithActiveItem: Story = {
  args: {
    activeId: 'profile',
  },
  name: 'With Active Item (Profile)',
};

export const HoverState: Story = {
  args: {
    activeId: undefined,
  },
  parameters: {
    pseudo: {
      hover: '.item',
    },
  },
};

export const ActiveItem: Story = {
  args: {
    activeId: 'skills',
  },
  name: 'Active Item State',
};