import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { useArgs } from 'storybook/internal/preview-api';
import { ThirdStepRegistration,ThirdStepRegistrationProps } from './index';

const meta: Meta<typeof ThirdStepRegistration> = {
    title: 'widgets/Registration/ThirdStepRegistration',
    component: ThirdStepRegistration,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
    // Добавляем render-функцию, чтобы сделать Storybook интерактивным
    render: (args) => {
        const [, updateArgs] = useArgs();

        const handleChange = (newData: any) => {
            // Обновляем аргументы "на лету", чтобы UI реагировал на клики
            updateArgs({ data: { ...args.data, ...newData } });
            args.onChange?.(newData);
        };

        return <ThirdStepRegistration {...args} onChange={handleChange} />;
    },
};

export default meta;
type Story = StoryObj<typeof ThirdStepRegistration>;

// 1. Пустая форма без кнопок навигации (Default)
export const Default: Story = {
    args: {
        data: {},
    },
};

// 2. Интерактивная история (здесь можно кликать и выбирать)
export const Interactive: Story = {
    args: {
        data: {},
        onBack: () => console.log('Клик назад'),
        onSubmit: () => console.log('Клик продолжить'),
    },
};

// 3. Выбрана категория (Демонстрация активации подкатегорий)
export const CategorySelected: Story = {
    args: {
        data: {
            category: 'design',
        },
        onBack: () => {},
        onSubmit: () => {},
    },
};

// 4. Демонстрация блокировки подкатегории (если категория не выбрана)
export const SubcategoryDisabled: Story = {
    args: {
        data: {
            skillName: 'Тестовый навык',
            // category отсутствует
        },
        onBack: () => {},
        onSubmit: () => {},
    },
};

// 5. Полностью заполненная форма (Filled)
export const Filled: Story = {
    args: {
        data: {
            skillName: 'React разработка',
            category: 'programming',
            subcategory: 'frontend',
            description: 'Помогу освоить React и экосистему с нуля до профи',
            image: 'https://via.placeholder.com/150',
        },
        onBack: () => {},
        onSubmit: () => {},
    },
};