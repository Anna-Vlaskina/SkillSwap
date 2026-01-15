import type { Meta, StoryObj } from '@storybook/react';
import { RegistrationPage } from './RegistrationPage';

const meta = {
  title: 'Pages/Registration/RegistrationPage',
  component: RegistrationPage,
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    initialStep: {
      control: { type: 'number', min: 1, max: 3 },
      defaultValue: 1,
    },
  },
} satisfies Meta<typeof RegistrationPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    initialStep: 1,
  },
};

export const Step2: Story = {
  args: {
    initialStep: 2,
  },
};

export const Step3: Story = {
  args: {
    initialStep: 3,
  },
};