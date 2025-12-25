export interface ButtonConfig {
    label: string;
    onClick: () => void;
    variant?: 'filled' | 'outlined' | 'text';
    disabled?: boolean;
    fullWidth?: boolean;
    color?: string;
    'aria-label'?: string;
    className?: string;
    type?: 'button' | 'submit' | 'reset';
    style?: React.CSSProperties;
  }
  
  export interface ActionButtonsProps {
    leftButton: ButtonConfig;
    rightButton: ButtonConfig;
    className?: string;
    gap?: string;
    width?: string;
  }