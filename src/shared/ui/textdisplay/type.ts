export interface TextDisplayBaseProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
  disabled?: boolean;
  label?: string;
  'aria-label'?: string;
  id?: string;
  className?: string;
}

export type TextDisplayProps =
  | (TextDisplayBaseProps & { label: string; 'aria-label'?: never })
  | (TextDisplayBaseProps & { label?: never; 'aria-label': string });