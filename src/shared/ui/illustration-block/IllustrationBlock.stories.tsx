import type { Meta, StoryObj } from '@storybook/react';
import { IllustrationBlock } from './IllustrationBlock';

const meta = {
  title: 'Shared/UI/Molecules/IllustrationBlock',
  component: IllustrationBlock,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    align: {
      control: 'select',
      options: ['left', 'center', 'right'],
      description: 'Выравнивание контента',
    },
    spacing: {
      control: 'radio',
      options: ['normal', 'compact'],
      description: 'Межстрочный интервал и отступы',
    },
  },
} satisfies Meta<typeof IllustrationBlock>;

export default meta;

type Story = StoryObj<typeof meta>;

// Базовый вариант (Welcome)
export const Welcome: Story = {
  args: {
    image: {
      src: '../public/images/light-bulb.png',
      alt: 'Лампочка знаний',
      width: 300,
      height: 300,
    },
    title: 'Добро пожаловать в SkillSwap!',
    description: 'Присоединяйтесь к SkillSwap и обменивайтесь знаниями и навыками с другими людьми',
    align: 'center',
    spacing: 'normal',
  },
};

// Кейс ошибки 404 (из скриншота ТЗ)
export const Error404: Story = {
  args: {
    image: {
      src: '../public/images/error 404.png',
      alt: 'Страница не найдена',
      width: 350,
    },
    title: 'Страница не найдена',
    description: 'К сожалению, эта страница недоступна. Вернитесь на главную страницу или попробуйте позже',
    align: 'center',
    spacing: 'compact',
  },
};

// Вариант с выравниванием по левому краю
export const LeftAligned: Story = {
  args: {
    image: {
      src: '../public/images/light-bulb.png',
      alt: 'Example',
      width: 200,
    },
    title: 'Заголовок слева',
    description: 'Этот пример демонстрирует левое выравнивание для использования в формах или списках.',
    align: 'left',
    spacing: 'normal',
  },
};