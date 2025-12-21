import type { Meta, StoryObj } from '@storybook/react';
import AvatarUI from './Avatar';

const meta: Meta<typeof AvatarUI> = {
  title: 'UI/Avatar',
  component: AvatarUI,
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof AvatarUI>;

// С картинкой
export const WithImage: Story = {
  args: {
    src: 'https://i.pravatar.cc/300',
    alt: 'User',
    size: 'medium',
  },
};

// Без картинки (плейсхолдер)
export const WithoutImage: Story = {
  args: {
    src: undefined,
    alt: 'Светлана',
    size: 'medium',
  },
};

// Разные размеры
export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
      <AvatarUI src="https://i.pravatar.cc/100" alt="Small" size="small" />
      <AvatarUI src="https://i.pravatar.cc/200" alt="Medium" size="medium" />
      <AvatarUI src="https://i.pravatar.cc/300" alt="Large" size="large" />
    </div>
  ),
};

// С ошибкой загрузки (покажет инициалы)
export const BrokenImage: Story = {
  args: {
    src: 'https://broken-link.com/image.jpg',
    alt: 'Светлана',
    size: 'medium',
  },
};
