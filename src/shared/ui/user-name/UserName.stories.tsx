import type { Meta, StoryObj } from '@storybook/react';
import UserName  from './UserName';

const meta: Meta<typeof UserName> = {
  title: 'shared/UserName',
  component: UserName,
  args: {
    name: 'Мария',
  },
};

export default meta;

type Story = StoryObj<typeof UserName>;

export const Base: Story = {};

export const SizeSm: Story = {
  args: {
    size: 'sm',
  },
};

export const SizeLg: Story = {
  args: {
    size: 'lg',
  },
};

export const AsParagraph: Story = {
  args: {
    as: 'p',
  },
};

export const AsHeadingH3: Story = {
  args: {
    as: 'h3',
  },
};

export const CustomColorPrimary: Story = {
  args: {
    color: '#253017',
  },
};

export const CustomColorDark: Story = {
  args: {
    color: '#0C0C0C',
  },
};
