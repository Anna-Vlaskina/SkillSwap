import type { Meta, StoryObj } from '@storybook/react';
import '../filter.module.css';
import FilterUI from './filter';

const meta: Meta<typeof FilterUI> = {
  title: 'Features/Filter',
  component: FilterUI,
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj<typeof FilterUI>;

export const Default: Story = {
  render: () => <FilterUI />,
  name: 'Default',
};

export const Centered: Story = {
  render: () => (
    <div style={{ width: 360, padding: 16, background: '#fff' }}>
      <FilterUI />
    </div>
  ),
  name: 'Centered (mobile width)',
  parameters: {
    viewport: { defaultViewport: 'mobile1' },
  },
};

export const WithWideContainer: Story = {
  render: () => (
    <div style={{ width: 1024, padding: 24, background: '#fff' }}>
      <FilterUI />
    </div>
  ),
  name: 'Wide container',
};
