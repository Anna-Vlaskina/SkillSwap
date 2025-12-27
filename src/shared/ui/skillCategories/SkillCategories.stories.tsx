import type { Meta, StoryObj } from '@storybook/react';
import { SkillCategoriesUI } from './SkillCategories';

const meta: Meta<typeof SkillCategoriesUI> = {
  title: 'Atoms/SkillCategories', // Путь в дереве Storybook
  component: SkillCategoriesUI,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof SkillCategoriesUI>;

// 1. Основной вариант
export const Default: Story = {
  args: {
    category: 'Development',
    subcategory: 'Frontend',
  },
};

// 2. Вариант только с категорией
export const OnlyCategory: Story = {
  args: {
    category: 'Design',
  },
};

// 3. Пустой вариант (проверка на null)
export const Empty: Story = {
  args: { category: '', subcategory: '' },
};
