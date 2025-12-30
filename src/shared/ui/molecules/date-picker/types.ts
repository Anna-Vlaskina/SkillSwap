import { DatePickerProps as ReactDatePickerProps } from 'react-datepicker';

export interface DatePickerProps {
    value?: Date | null;
    onChange: (date: Date | null) => void;
    disabled?: boolean;
    placeholder?: string;
    className?: string;
  }