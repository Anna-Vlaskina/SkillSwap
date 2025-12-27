import type { Meta, StoryObj } from '@storybook/react';
import { PhotoSlider } from './PhotoSlider';

const meta: Meta<typeof PhotoSlider> = {
  title: 'UI/PhotoSlider',
  component: PhotoSlider,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof PhotoSlider>;

const baseImages = [
  {
    id: '1',
    src: 'https://picsum.photos/seed/slider-1/600/600',
    alt: 'Photo 1',
  },
  {
    id: '2',
    src: 'https://picsum.photos/seed/slider-2/600/600',
    alt: 'Photo 2',
  },
  {
    id: '3',
    src: 'https://picsum.photos/seed/slider-3/600/600',
    alt: 'Photo 3',
  },
  {
    id: '4',
    src: 'https://picsum.photos/seed/slider-4/600/600',
    alt: 'Photo 4',
  },
];

export const Default: Story = {
  args: {
    images: baseImages,
  },
};

export const SingleImage: Story = {
  args: {
    images: [baseImages[0]],
  },
};

export const WithOverflow: Story = {
  args: {
    images: [
      ...baseImages,
      {
        id: '5',
        src: 'https://picsum.photos/seed/slider-5/600/600',
        alt: 'Photo 5',
      },
      {
        id: '6',
        src: 'https://picsum.photos/seed/slider-6/600/600',
        alt: 'Photo 6',
      },
    ],
  },
};
