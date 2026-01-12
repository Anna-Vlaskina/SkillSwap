import type { Meta, StoryObj } from '@storybook/react';
import { SkillCardUI } from './ui/SkillCard';

const meta: Meta<typeof SkillCardUI> = {
  title: 'Widgets/SkillCard',
  component: SkillCardUI,
};

export default meta;
type Story = StoryObj<typeof SkillCardUI>;

// Создаем "чистые" объекты данных
const mockSkill = {
  title: 'Игра на барабанах',
  categories: ['Творчество и искусство', 'Музыка и звук'],
  description:
    'Привет! Я играю на барабанах уже больше 10 лет — от репетиций в гараже до выступлений на сцене с живыми группами. ' +
    'Научу основам техники (и как не отбить себе пальцы), играть любимые ритмы и разбирать песни, ' +
    'импровизировать и звучать уверенно даже без партитуры',
  images: [
    {
      id: '1',
      src: 'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=800',
      alt: '1',
    },
    { id: '2', src: 'https://images.unsplash.com/photo-1543443258-92b04ad5ec6b?w=400', alt: '2' },
    {
      id: '3',
      src: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400',
      alt: '3',
    },
    {
      id: '4',
      src: 'https://images.unsplash.com/photo-1594623930572-300a3011d9ae?w=400',
      alt: '4',
    },
    {
      id: '5',
      src: 'https://images.unsplash.com/photo-1516280440614-37939bb91d13?w=400',
      alt: '5',
    },
  ],
};

const mockUser = {
  name: 'Иван',
  avatarUrl: 'https://i.pravatar.cc/150',
  description: 'Привет! Люблю ритм, кофе по утрам и людей, которые не боятся пробовать новое',
  skills: ['Игра на барабанах'],
};

export const Default: Story = {
  args: {
    skill: mockSkill,
    user: mockUser,
  },
};

export const WithoutImages: Story = {
  args: {
    ...Default.args,
    skill: {
      ...mockSkill, // Используем константу вместо Default.args?.skill!
      images: [],
    },
  },
};

export const LongDescription: Story = {
  args: {
    ...Default.args,
    skill: {
      ...mockSkill,
      title: 'Очень длинное название '.repeat(5),
      description: 'Очень длинное описание '.repeat(10),
    },
    user: {
      ...mockUser,
      description: 'Длинное описание юзера '.repeat(5),
    },
  },
};

export const MinimalUserInfo: Story = {
  args: {
    ...Default.args,
    user: {
      name: 'Аноним',
      skills: [],
    },
  },
};
