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

registerLocale('ru', ru);


const CustomInput = forwardRef<HTMLInputElement, {
    value?: string;
    onClick?: () => void;
    disabled?: boolean;
    placeholder?: string;
}>(({ value, onClick, disabled, placeholder }, ref) => {
    // Используем div как контейнер для обработки кликов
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
                className={styles.input}
                style={{ cursor: disabled ? 'not-allowed' : 'pointer' }}
            />
        </div>
    );
});

// для отладки
CustomInput.displayName = 'CustomInput';

// Заменяем CustomFooter на ActionButtons
const CustomFooter = ({ onApply, onCancel, selectedDate }: {
    onApply: () => void;
    onCancel: () => void;
    selectedDate: Date | null;
}) => (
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
            disabled: !selectedDate,
            fullWidth: true,
        }}
        layout="horizontal"
        gap="sm"
        align="stretch"
        justify="space-between"
    />
);

// Заменяем CustomHeader на MonthYearSelector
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
    const currentMonth = date.getMonth() + 1; // MonthYearSelector использует 1-12, а не 0-11

    const handleMonthChange = (month: number) => {
        changeMonth(month - 1); // Конвертируем обратно в 0-11 для react-datepicker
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

// Кастомный контейнер для календаря с футером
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

    
    className,
    onApply,
    onCancel,
}) => {
        const [tempDate, setTempDate] = useState<Date | null>(selected);
        const [isOpen, setIsOpen] = useState(false);

        // Синхронизация tempDate с внешним selected
        useEffect(() => {
            setTempDate(selected);
        }, [selected]);

        const handleApply = useCallback(() => {
            if (tempDate) {
                onChange?.(tempDate);
            }
            onApply?.();
            setIsOpen(false);
        }, [tempDate, onChange, onApply]);

        const handleCancel = useCallback(() => {
            setTempDate(selected);
            onCancel?.();
            setIsOpen(false);
        }, [selected, onCancel]);

        // Обработчик выбора даты в календаре (только меняет временное значение)
        const handleDateSelect = useCallback((date: Date | null) => {
            setTempDate(date);
        }, []);

        // Обработчик клика по инпуту
        const handleInputClick = useCallback(() => {
            if (!disabled) {
                setIsOpen(true);
            }
        }, [disabled]);

        // Обработчик закрытия по клику вне календаря
        const handleClickOutside = useCallback(() => {
            handleCancel();
        }, [handleCancel]);

        // Функция для рендера кастомного контейнера
        const renderCalendarContainer = useCallback(({ children }: { children: React.ReactNode }) => (
            <CalendarContainer
                onApply={handleApply}
                onCancel={handleCancel}
                selectedDate={tempDate}
            >
                {children}
            </CalendarContainer>
        ), [handleApply, handleCancel, tempDate]);

        // Функция для рендера кастомного инпута
        const renderCustomInput = useCallback((props: any, ref: React.Ref<HTMLInputElement>) => (
            <CustomInput
                {...props}
                ref={ref}
                disabled={disabled}
                placeholder={placeholder}

                onClick={handleInputClick}
            />
        ), [disabled, placeholder, handleInputClick]);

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
            </div>
        );
    };

export default DatePicker;