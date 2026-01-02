import React, { forwardRef, useState, useCallback, useEffect } from 'react';
import DatePickerLib from 'react-datepicker';
import { registerLocale } from 'react-datepicker';
import { ru } from 'date-fns/locale';
import { Icon } from '../../icon';
import { DatePickerProps } from './types';
import { MonthYearSelector } from '../month-year-selector'; 
import { ActionButtons } from '../action-buttons'; 
import Input from '../../input/Input'; 
import 'react-datepicker/dist/react-datepicker.css';
import styles from './DatePicker.module.css';
import { MIN_DATE, MAX_DATE } from '../../../lib/constants/date';

registerLocale('ru', ru);


const validateDate = (date: Date): string | null => {
  if (date > MAX_DATE) {
    return 'Дата не может быть в будущем';
  }
  
  if (date < MIN_DATE) {
    return `Дата не может быть раньше ${MIN_DATE.getFullYear()} года`;
  }
  
  return null;
};

const CustomInput = forwardRef<HTMLInputElement, {
    value?: string;
    onClick?: () => void;
    disabled?: boolean;
    placeholder?: string;
    error?: string; 
}>(({ value, onClick, disabled, placeholder, error }, ref) => {
    const handleClick = (e: React.MouseEvent) => {
        e.preventDefault();
        if (!disabled) {
            onClick?.();
        }
    };

    return (
        <div className={styles.inputWrapper} onClick={handleClick} ref={ref as React.RefObject<HTMLDivElement>}>
            <Input
                type='text'
                value={value || ''}
                onChange={() => {}} 
                readOnly
                disabled={disabled}
                placeholder={placeholder}
                endIcon={<Icon name="calendar" size={20} className={`${styles.iconWrapper}`}/>}
                className={`${styles.input} ${error ? styles.error : ''}`}
                style={{ cursor: disabled ? 'not-allowed' : 'pointer' }}
                error={!!error} 
                errorMessage={error} 
            />
        </div>
    );
});

CustomInput.displayName = 'CustomInput';

// Исправленный CustomFooter с return
const CustomFooter = ({ onApply, onCancel, selectedDate }: {
    onApply: () => void;
    onCancel: () => void;
    selectedDate: Date | null;
}) => {
    const isDateValid = selectedDate ? !validateDate(selectedDate) : false;
    
    return (
        <ActionButtons
            leftButton={{
                label: 'Отменить',
                onClick: onCancel,
                variant: 'outlined',
                className: styles.cancelButton,
                fullWidth: true,
            }}
            rightButton={{
                label: 'Выбрать',
                onClick: onApply,
                variant: 'filled',
                className: styles.applyButton,
                disabled: !isDateValid,
                fullWidth: true,
            }}
            layout="horizontal"
            gap="sm"
            align="stretch"
            justify="space-between"
        />
    );
};

// CustomHeader остается без изменений
const CustomHeader = ({
    date,
    changeYear,
    changeMonth
}: {
    date: Date;
    changeYear: (year: number) => void;
    changeMonth: (month: number) => void;
}) => {
    const currentYear = date.getFullYear();
    const currentMonth = date.getMonth() + 1;

    const handleMonthChange = (month: number) => {
        changeMonth(month - 1);
    };

    const handleYearChange = (year: number) => {
        changeYear(year);
    };

    return (
        <div className={styles.customHeader}>
            <MonthYearSelector
                month={currentMonth}
                year={currentYear}
                onMonthChange={handleMonthChange}
                onYearChange={handleYearChange}
                className={styles.monthYearSelector}
            />
        </div>
    );
};

const CalendarContainer = ({
    children,
    onApply,
    onCancel,
    selectedDate
}: {
    children: React.ReactNode;
    onApply: () => void;
    onCancel: () => void;
    selectedDate: Date | null;
}) => {
    return (
        <div className={styles.calendarContainer}>
            <div className={styles.calendarContent}>
                {children}
            </div>
            <CustomFooter
                onApply={onApply}
                onCancel={onCancel}
                selectedDate={selectedDate}
            />
        </div>
    );
};

export const DatePicker: React.FC<DatePickerProps & {
    onApply?: () => void;
    onCancel?: () => void;
}> = ({
    selected = null,
    onChange,
    disabled = false,
    placeholder = 'дд.мм.гггг',
    minDate = MIN_DATE,
    maxDate = MAX_DATE,
    className,
    onApply,
    onCancel,
}) => {
        const [tempDate, setTempDate] = useState<Date | null>(selected);
        const [isOpen, setIsOpen] = useState(false);
        const [validationError, setValidationError] = useState<string | null>(null);

        // Синхронизация tempDate с внешним selected
        useEffect(() => {
            setTempDate(selected);
        }, [selected]);

        // Валидация при изменении tempDate
        useEffect(() => {
            if (tempDate) {
                const error = validateDate(tempDate);
                setValidationError(error);
            } else {
                setValidationError(null);
            }
        }, [tempDate]);

        const handleApply = useCallback(() => {
            if (tempDate && !validateDate(tempDate)) {
                onChange?.(tempDate);
                onApply?.();
                setIsOpen(false);
                setValidationError(null);
            }
        }, [tempDate, onChange, onApply]);

        const handleCancel = useCallback(() => {
            setTempDate(selected);
            setValidationError(null);
            onCancel?.();
            setIsOpen(false);
        }, [selected, onCancel]);

        const handleDateSelect = useCallback((date: Date | null) => {
            setTempDate(date);
            if (date) {
                const error = validateDate(date);
                setValidationError(error);
            } else {
                setValidationError(null);
            }
        }, []);

        const handleInputClick = useCallback(() => {
            if (!disabled) {
                setIsOpen(true);
            }
        }, [disabled]);

        const handleClickOutside = useCallback(() => {
            handleCancel();
        }, [handleCancel]);

        const renderCalendarContainer = useCallback(({ children }: { children: React.ReactNode }) => (
            <CalendarContainer
                onApply={handleApply}
                onCancel={handleCancel}
                selectedDate={tempDate}
            >
                {children}
            </CalendarContainer>
        ), [handleApply, handleCancel, tempDate]);

        const renderCustomInput = useCallback((props: any, ref: React.Ref<HTMLInputElement>) => (
            <CustomInput
                {...props}
                ref={ref}
                disabled={disabled}
                placeholder={placeholder}
                error={validationError || undefined}
                onClick={handleInputClick}
            />
        ), [disabled, placeholder, validationError, handleInputClick]);

        return (
            <div className={`${styles.wrapper} ${className || ''}`}>
                <DatePickerLib
                    selected={tempDate}
                    disabled={disabled}
                    onChange={handleDateSelect}
                    onSelect={handleDateSelect}
                    placeholderText={placeholder}
                    dateFormat="dd.MM.yyyy"
                    locale="ru"
                    minDate={minDate}
                    maxDate={maxDate}
                    customInput={React.createElement(
                        forwardRef(renderCustomInput)
                    )}
                    showPopperArrow={false}
                    fixedHeight
                    open={isOpen}
                    onClickOutside={handleClickOutside}
                    onKeyDown={(e) => {
                        if (e.key === 'Escape') {
                            handleCancel();
                        }
                    }}
                    renderCustomHeader={(props: any) => <CustomHeader {...props} />}
                    calendarContainer={renderCalendarContainer}
                    shouldCloseOnSelect={false}
                    preventOpenOnFocus
                />
                {/* Показываем ошибку валидации под календарем */}
                {validationError && (
                    <div className={styles.validationError}>
                        {validationError}
                    </div>
                )}
            </div>
        );
    };

export default DatePicker;

