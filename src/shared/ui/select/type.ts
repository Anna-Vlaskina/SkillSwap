export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  // Обязательные пропсы (контролируемость)
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  isOpen: boolean; // обязательный для контролируемости
  onToggle: (isOpen: boolean) => void; // обязательный колбэк

  // Базовые пропсы
  placeholder?: string;
  error?: boolean;
  disabled?: boolean;

  // Технические
  className?: string;
  'data-testid'?: string;
}