import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { SkillTitle } from './SkillTitle';
import { SkillTitleProps } from './type';

export default {
  title: 'UI/SkillTitle',
  component: SkillTitle,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    title: {
      control: 'text',
      description: 'Текст названия навыка',
      defaultValue: 'Игра на барабанах',
    },
    className: {
      control: 'text',
      description: 'Дополнительные CSS-классы',
    },
  },
} as Meta<typeof SkillTitle>;

const Template: StoryFn<SkillTitleProps> = (args) => <SkillTitle {...args} />;

export const Default = Template.bind({});
Default.args = {
  title: 'Игра на барабанах',
};

export const LongTitle = Template.bind({});
LongTitle.args = {
  title: 'Игра на барабанах с элементами импровизации и сложными ритмами',
};
// Добавляем декоратор, который ограничивает ширину контейнера
LongTitle.decorators = [
  (Story) => (
    <div style={{ 
      width: '399px', // Ограничиваем ширину контейнера для примера
      border: '1px dashed #ccc', 
      padding: '16px',
      borderRadius: '4px'
    }}>
      <Story />
      <div style={{ 
        fontSize: '12px', 
        color: '#666', 
        marginTop: '8px',
        fontStyle: 'italic'
      }}>
        Текст обрезается при превышении ширины контейнера
      </div>
    </div>
  ),
];
