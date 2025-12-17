
import type { Meta, StoryObj } from '@storybook/react';
import { Tag } from './Tag';

const meta = {
  title: 'UI/Tag',
  component: Tag,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Текст навыка (отображаемый текст на теге)',
    },
    color: {
      control: { type: 'select' },
      options: [
        'business',
        'art',
        'languages',
        'education',
        'home',
        'health',
        'another'
      ],
      description: 'Цвет тега',
    },
  },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TeamManagement: Story = {
  args: {
    label: 'Управление командой',
    color: 'business',
  },
};

export const Meditation: Story = {
  args: {
    label: 'Медитация',
    color: 'health',
  },
};

export const English: Story = {
  args: {
    label: 'Английский язык',
    color: 'languages',
  },
};

export const Cooking: Story = {
  args: {
    label: 'Приготовление еды',
    color: 'home',
  },
};

export const Default: Story = {
  args: {
    label: 'Навык',
    color: 'another',
  },
};