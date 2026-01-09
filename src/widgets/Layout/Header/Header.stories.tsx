import type { Meta, StoryObj } from '@storybook/react';
import { HeaderUnauth } from './HeaderUnauth/HeaderUnauth';
import { HeaderUnauthFiltered } from './HeaderUnauthFiltered/HeaderUnauthFiltered';
import { HeaderAuth } from './HeaderAuth/HeaderAuth';
import { HeaderForm } from './HeaderForm/HeaderForm';

const meta = {
    title: 'Widgets/Header',
    parameters: {
        layout: 'fullscreen',
        backgrounds: {
            default: 'white',
            values: [{ name: 'white', value: '#ffffff' }],
        },
    },
    decorators: [
        (Story) => (
            <div style={{ backgroundColor: '#ffffff', minHeight: '100vh' }}>
                <Story />
            </div>
        ),
    ],
    args: {
        onThemeToggle: () => console.log('Theme toggle'),
    }
} satisfies Meta;

export default meta;

// 1. Неавторизованный (Тип 1)
export const Unauth: StoryObj<typeof HeaderUnauth> = {
    render: (args) => <HeaderUnauth {...args} />,
    args: {
        onSearch: (v) => console.log(v),
        onLogin: () => {},
        onRegister: () => {},
        searchValue: '',
    }
};

// 2. Неавторизованный с фильтрами (Тип 2)
export const UnauthFiltered: StoryObj<typeof HeaderUnauthFiltered> = {
    render: (args) => <HeaderUnauthFiltered {...args} />,
    args: {
        onLogin: () => {},
        onRegister: () => {},
        onSkillSelect: (v) => console.log('Skill selected:', v),
    }
};

// 3. Авторизованный (Тип 3)
export const Authorized: StoryObj<typeof HeaderAuth> = {
    render: (args) => <HeaderAuth {...args} />,
    args: {
        user: {
            name: 'Джон', 
            avatar: 'https://i.pravatar.cc/150?u=maria'
        },
        onNotifications: () => {},
        onLikes: () => {},
        onProfile: () => {},
        onSearch: (v) => console.log(v),
        searchValue: '',
    }
};

// 4. Для форм (Тип 4)
export const Form: StoryObj<typeof HeaderForm> = {
    render: (args) => <HeaderForm {...args} />,
    args: {
        onClose: () => console.log('Close clicked'),
    }
};