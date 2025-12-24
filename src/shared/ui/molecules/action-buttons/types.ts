export interface ButtonConfig {
    label: string;
    onClick: () => void;
    variant?: 'filled' | 'outlined' | 'text';
    disabled?: boolean;
    fullWidth?: boolean;
    color?: string;
    'aria-label'?: string;
    className?: string;
  }
  
  export interface ActionButtonsProps {
    leftButton: ButtonConfig;
    rightButton: ButtonConfig;
    align?: 'left' | 'center' | 'right' | 'space-between';
    className?: string;
    gap?: string;
    width?: string;
  }