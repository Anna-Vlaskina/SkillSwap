import type { Meta, StoryObj } from '@storybook/react';
import { CheckBoxUI } from './Checkbox';
import type { ICheckBoxItemUI } from './types';
import './Checkbox.module.css';

const meta: Meta<typeof CheckBoxUI> = {
  title: 'Shared/UI/Checkbox',
  component: CheckBoxUI,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    id: { control: 'text' },
    checked: { control: 'boolean' },
    icon: { control: false }, 
    onChange: { action: 'changed' },
  },
};

export default meta;
type Story = StoryObj<typeof CheckBoxUI>;

const ExampleIcon = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" stroke="#2f855a" strokeWidth="2" />
    <path
      d="M7 12l3 3 7-7"
      stroke="#2f855a"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const Default: Story = {
  args: {
    id: 'checkbox-1',
    checked: false,
    icon: ExampleIcon,
  } as ICheckBoxItemUI,
};

export const Checked: Story = {
  args: {
    id: 'checkbox-2',
    checked: true,
    icon: ExampleIcon,
  } as ICheckBoxItemUI,
};

export const Interactive: Story = {
  render: args => <CheckBoxUI {...(args as ICheckBoxItemUI)} />,
  args: {
    id: 'checkbox-3',
    checked: false,
    icon: ExampleIcon,
  } as ICheckBoxItemUI,
};
