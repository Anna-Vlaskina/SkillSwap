import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { SearchInput } from './SearchInput';

const meta = {
  title: 'UI/SearchInput',
  component: SearchInput,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof SearchInput>;

export default meta;
type Story = StoryObj<typeof SearchInput>;

// Интерактивный пример
const InteractiveExample = () => {
  const [value, setValue] = useState('');
  
  return (
    <div style={{ width: '648px' }}>
      <SearchInput
        value={value}
        onChange={setValue}
        placeholder="Искать навык"
        activePlaceholder="Искать навык"
        onClear={() => console.log('Очищено')}
      />
      <div style={{ marginTop: '16px', fontSize: '14px', color: '#666' }}>
        Значение: "{value}"
      </div>
    </div>
  );
};

export const Interactive: Story = {
  render: () => <InteractiveExample />,
};

// С начальным значением
export const WithValue: Story = {
  args: {
    value: 'Пример текста запроса для ввода',
    placeholder: 'Искать навык',
    onChange: () => {},
    onClear: () => {},
  },
};



