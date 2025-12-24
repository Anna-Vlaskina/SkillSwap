// Тест скрола(Demo)
import type { Meta, StoryObj } from '@storybook/react';
import { ScrollContainerUI } from './scrollContainer';

const meta: Meta<typeof ScrollContainerUI> = {
  title: 'Shared/ScrollContainer',
  component: ScrollContainerUI,
};

export default meta;
type Story = StoryObj<typeof ScrollContainerUI>;

export const Default: Story = {
  argTypes: {
    variant: {
      options: ['scrollsite', 'scrollmenu'],
      control: { type: 'radio' },
    },
  },
  args: {
    variant: 'scrollsite',
    height: '300px',
    children: (
      <div style={{ height: '600px', background: '#808080' }}>Демка для скрола, скролл появится при наведении</div>
    ),
  },
};
