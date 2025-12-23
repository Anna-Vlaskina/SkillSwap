// Footer.stories.tsx - с декораторами
import type { Meta, StoryObj } from '@storybook/react-vite';
import { MemoryRouter } from 'react-router-dom';
import { Footer } from './Footer';

const meta = {
  title: 'Widgets/Footer',
  component: Footer,
  decorators: [
    Story => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
} satisfies Meta<typeof Footer>;

export default meta;

type Story = StoryObj<typeof meta>;

// Все варианты в одной стори
export const AllVariants: Story = {
  render: () => (
    <div>
      <div>
        <h3>Без точек</h3>
        <Footer dottedIndices={[]} />
      </div>

      <div>
        <h3>С точками у некоторых элементов</h3>
        <Footer dottedIndices={[0, 3]} />
      </div>
    </div>
  ),
};
