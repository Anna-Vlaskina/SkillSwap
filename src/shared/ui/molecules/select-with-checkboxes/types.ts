export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectWithCheckboxesProps {
  // Данные
  options: SelectOption[];
  selectedValues: string[];
  onChange: (selected: string[]) => void;
  
  // Пропсы для отображения
  placeholder?: string;
  error?: boolean;
  disabled?: boolean;
  label?: string;
  iconPosition?: 'left' | 'right';
  iconSize?: number;
  className?: string;
  'data-testid'?: string;
  
  // Особые возможности
  showSelectAll?: boolean;
  selectAllLabel?: string;
  maxDisplayedItems?: number;
  searchable?: boolean;
}

