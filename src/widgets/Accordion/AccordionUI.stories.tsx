// src/shared/ui/accordion/AccordionUI.stories.tsx
import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import type { IAccordionUI } from './types';
import './accordion.module.css';
import { AccordionUI } from './Accordion';

const meta: Meta<typeof AccordionUI> = {
  title: 'Shared/UI/Accordion/AccordionUI',
  component: AccordionUI,
  parameters: { layout: 'padded' },
  argTypes: {
    id: { control: 'text' },
    labelText: { control: 'text' },
    icon: { control: false },
    onValueChange: { action: 'onValueChange' },
  },
};

export default meta;
type Story = StoryObj<typeof AccordionUI>;

/** Контролируемая обёртка для демонстрации поведения value/onValueChange */
const ControlledTemplate = (args: IAccordionUI) => {
  const [open, setOpen] = useState<string | undefined>(undefined);
  return (
    <div style={{ width: 360 }}>
      <AccordionUI {...args} value={open} onValueChange={val => setOpen(val)}>
        <div style={{ padding: 12 }}>
          <p>Содержимое аккордеона. Здесь можно разместить любой JSX.</p>
        </div>
      </AccordionUI>
    </div>
  );
};

export const Default: Story = {
  render: () => (
    <>
      <ControlledTemplate id="acc-1" labelText="Заголовок аккордеона" />
    </>
  ),
};

export const WithIcon: Story = {
  render: () => (
    <ControlledTemplate
      id="acc-2"
      labelText="С иконкой"
      icon={
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M6 9l6 6 6-6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      }
    />
  ),
};
