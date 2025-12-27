import type { Meta, StoryObj } from '@storybook/react';
import type { IRadioItemUI } from './types';
import './Radio.module.css';
import { RadioItemUI } from './Radio';

const meta: Meta<typeof RadioItemUI> = {
  title: 'Shared/UI/RadioItem',
  component: RadioItemUI,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    title: { control: 'text' },
    value: { control: 'text' },
    name: { control: 'text' },
    checked: { control: 'boolean' },
    onChange: { action: 'changed' },
  },
};

export default meta;
type Story = StoryObj<typeof RadioItemUI>;

export const Default: Story = {
  args: {
    title: 'Option A',
    value: 'option-a',
    name: 'example',
    checked: false,
  } as IRadioItemUI,
};

export const Checked: Story = {
  args: {
    title: 'Selected option',
    value: 'option-b',
    name: 'example',
    checked: true,
  } as IRadioItemUI,
};

export const Interactive: Story = {
  render: args => <RadioItemUI {...(args as IRadioItemUI)} />,
  args: {
    title: 'Interactive',
    value: 'interactive',
    name: 'interactive-group',
    checked: false,
  } as IRadioItemUI,
};
