// src/shared/ui/atoms/image/Image.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { Image } from './Image';
import { ImageProps } from './types';

const meta: Meta<typeof Image> = {
  title: 'Atoms/Image',
  component: Image,
  tags: ['autodocs'],
  argTypes: {
    objectFit: {
      control: 'select',
      options: ['cover', 'contain', 'fill', 'none', 'scale-down'],
    },
    loading: {
      control: 'select',
      options: ['lazy', 'eager'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Image>;

const exampleImages = {
  landscape: 'https://abrakadabra.fun/uploads/posts/2022-01/1641360804_5-abrakadabra-fun-p-zadnii-fon-anime-naruto-6.jpg',
  portrait: 'https://abrakadabra.fun/uploads/posts/2022-02/1643833813_1-abrakadabra-fun-p-pein-naruto-skrini-1.jpg',
  square: 'https://preview.redd.it/itachi-uchiha-v0-uq9bah1u441c1.jpg?width=640&crop=smart&auto=webp&s=40b69d05bbb275b4c0fd1a360df2d5ff59257e6c',
  error: 'https://weeek.net/assets/thumbnails/blog/12-oshibok-rukovoditelya-v-upravlenii-komandoj-1230.jpgы',
};

export const Default: Story = {
  args: {
    src: exampleImages.landscape,
    alt: 'Красивый пейзаж ',
    width: 400,
    height: 300,
    borderRadius: '8px',
  },
};

export const WithSkeleton: Story = {
  args: {
    src: exampleImages.portrait,
    alt: 'Портрет пэйна',
    width: 300,
    height: 400,
    showSkeleton: true,
  },
};

export const WithError: Story = {
  args: {
    src: exampleImages.error,
    alt: 'Изображение, которое не загрузится',
    width: 400,
    height: 300,
    
  },
};

export const WithLazyLoading: Story = {
  args: {
    src: exampleImages.square,
    alt: 'Квадратное изображение Итачи',
    width: 300,
    height: 300,
    loading: 'lazy',
  },
};

export const WithAspectRatio: Story = {
  args: {
    src: exampleImages.landscape,
    alt: 'Изображение с фиксированным соотношением сторон 16:9',
    width: '100%',
    aspectRatio: '16/9',
    objectFit: 'cover',
  },
};

export const WithCaption: Story = {
  args: {
    src: exampleImages.landscape,
    alt: 'Закат в горах',
    width: 400,
    height: 250,
    caption: 'Красивый закат ',
  },
};

export const ClickableImage: Story = {
  args: {
    src: exampleImages.square,
    alt: 'Кликабельное изображение',
    width: 200,
    height: 200,
    onClick: () => alert('Изображение кликнуто!'),
  },
};