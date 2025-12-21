import type { Meta, StoryObj } from '@storybook/react';
import Input from './Input';
import Search from '../../assets/icons/search.svg';

const meta: Meta<typeof Input> = {
  title: 'UI/Input',
  component: Input,
};

export default meta;
type Story = StoryObj<typeof Input>;

// Без иконки
export const Default: Story = {
  args: {
    placeholder: 'Введите текст...',
    value: '',
  },
};

// С иконкой
export const WithIcon: Story = {
  args: {
    placeholder: 'Поиск...',
    value: '',
    icon: <Search />,
  },
};
