import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { IconActionsGroupUI } from './IconActionsGroup';

const meta: Meta<typeof IconActionsGroupUI> = {
  title: 'Molecules/IconActionsGroup',
  component: IconActionsGroupUI,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof IconActionsGroupUI>;

const InteractiveGroup = (args: any) => {
  const [isLiked, setIsLiked] = useState(args.liked);

  return (
    <IconActionsGroupUI
      {...args}
      liked={isLiked}
      onToggle={() => {
        setIsLiked(!isLiked);
        args.onToggle?.();
      }}
    />
  );
};

export const Interactive: Story = {
  render: args => <InteractiveGroup {...args} />,
  args: {
    liked: false,
  },
};
