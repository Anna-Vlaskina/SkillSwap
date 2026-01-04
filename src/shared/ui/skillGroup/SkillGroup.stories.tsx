import type { Meta, StoryObj } from '@storybook/react-vite';
import { SkillGroup } from './SkillGroup';

const meta = {
  title: 'Molecules/SkillGroup',
  component: SkillGroup,
  tags: ['autodocs'], 
} satisfies Meta<typeof SkillGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const CanTeach: Story = {
  args: {
    title: 'Может научить',
    skills: ['Английский язык'],
    type: 'education',
  },
};

export const WantsToLearn: Story = {
  args: {
    title: 'Хочет научиться',
    skills: ['Тайм менеджмент', 'Медитация'],
    type: 'want',
  },
};

export const WithMaxTags: Story = {
  args: {
    title: 'Хочет научиться',
    skills: ['Тайм менеджмент', 'Медитация', 'Программирование', 'Дизайн'],
    type: 'want',
    maxTags: 2,
  },
};

export const AllSkills: Story = {
  args: {
    title: 'Все навыки',
    skills: ['Английский язык', 'Тайм менеджмент', 'Медитация'],
    type: 'can',
  },
};
