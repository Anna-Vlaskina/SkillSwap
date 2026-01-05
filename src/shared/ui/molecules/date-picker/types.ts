import { DatePickerProps as ReactDatePickerProps } from 'react-datepicker';

export interface DatePickerProps {
    onChange: (date: Date | null) => void;
    disabled?: boolean;
    placeholder?: string;
    className?: string;
    minDate?: Date;  // по умолчанию 1900-01-01
    maxDate?: Date;  // по умолчанию сегодня
    value?: Date | null;  // или selected в зависимости от кода
    selected?: Date | null;  // выбранная дата
  }