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
    src: '/school-board.png',
    alt: 'Photo 1',
  },
  {
    id: '2',
    src: '/light-bulb.png',
    alt: 'Photo 2',
  },
  {
    id: '3',
    src: '/user-info.png',
    alt: 'Photo 3',
  },
  {
    id: '4',
    src: '/logo-icon.png',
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
        src: '/error-404.png',
        alt: 'Photo 5',
      },
      {
        id: '6',
        src: '/error-500.png',
        alt: 'Photo 6',
      },
    ],
  },
};
