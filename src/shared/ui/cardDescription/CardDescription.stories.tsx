import type { Meta, StoryObj } from '@storybook/react';
import CardDescription from './CardDescription';
import type { CardDescriptionProps } from './CardDescription.types';

type CardDescriptionStoryProps = CardDescriptionProps & {
  containerWidth?: string | number;
};

const userDescription =
  'Опытный фронтенд-разработчик с 5-летним стажем. Специализируюсь на React, TypeScript и современной экосистеме JavaScript. Люблю создавать чистый, поддерживаемый код и делиться знаниями с командой. Активно участвую в open-source проектах и tech-сообществах.';
const skillDescription =
  'Навык включает работу с хуками, контекстом и кастомными хуками. Рассматриваются основные паттерны использования и best practices.';

const meta: Meta<CardDescriptionStoryProps> = {
  title: 'shared/ui/CardDescription',
  component: CardDescription,
  parameters: { layout: 'padded' },
  argTypes: {
    text: { control: 'text' },
    align: { control: { type: 'inline-radio' }, options: ['justify', 'left'] },
    maxLines: { control: { type: 'number', min: 1, max: 10, step: 1 } },
    showTooltip: { control: 'boolean' },
    containerWidth: {
      control: 'text',
      description: 'Ширина контейнера Storybook (например, 240px или 60%)',
    },
  },
  args: {
    text: userDescription,
    align: 'justify',
    maxLines: 3,
    showTooltip: true,
    containerWidth: '420px',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const renderWithContainer: Story['render'] = (args) => {
  const { containerWidth, ...componentProps } = args as CardDescriptionStoryProps;
  const width = containerWidth ?? '420px';

  return (
    <div
      style={{
        width,
        maxWidth: '100%',
        padding: '12px',
        border: '1px dashed #dfe6d2',
        background: '#f9faf6',
      }}
    >
      <CardDescription {...componentProps} />
    </div>
  );
};

export const UserCardExample: Story = {
  name: 'User card (justify)',
  args: {
    text: userDescription,
    align: 'justify',
    maxLines: 3,
    containerWidth: '420px',
  },
  render: renderWithContainer,
};

export const SkillCardExample: Story = {
  name: 'Skill card (left)',
  args: {
    text: skillDescription,
    align: 'left',
    maxLines: 3,
    containerWidth: '320px',
  },
  render: renderWithContainer,
};

export const TruncatedText: Story = {
  args: {
    text: userDescription,
    align: 'justify',
    maxLines: 2,
    containerWidth: '220px',
  },
  render: renderWithContainer,
};

export const Empty: Story = {
  args: {
    text: '',
    align: 'justify',
    maxLines: 3,
    containerWidth: '320px',
  },
  render: renderWithContainer,
};
