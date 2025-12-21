import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Modal } from './Modal';

const meta: Meta<typeof Modal> = {
  title: 'Shared/Modal',
  component: Modal,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Modal>;

// Базовый пример
export const Default: Story = {
  args: {
    isOpen: true,
    children: 'Содержимое модального окна (React-компонент), растягивается при увеличении контента',
  },
};

// Базовый пример с пустым содержимым
export const Empty: Story = {
  args: {
    isOpen: true,
    children: '',
  },
};

// Интерактивный пример
export const Interactive: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    
    return (
      <>
        <button onClick={() => setIsOpen(true)}>Открыть модальное окно</button>
        <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
          <div>
            <p>Содержимое модального окна</p>
            <button onClick={() => setIsOpen(false)}>Закрыть</button>
          </div>
        </Modal>
      </>
    );
  }
};