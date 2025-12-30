export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  value: string | null;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  error?: boolean;
  onChange: (value: string) => void;
  className?: string;
}