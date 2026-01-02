import React from 'react';

import { MonthYearSelectorProps } from './types';
import styles from './MonthYearSelector.module.css'
import { useRef } from 'react';
import { SelectWithArrowIcon } from '../SelectWithArrowIcon'

export const MonthYearSelector: React.FC<MonthYearSelectorProps> = ({
    month,
    year,
    onMonthChange,
    onYearChange,
    className = '',
}) => {
    const safeMonth = month ?? 1;
    const safeYear = year ?? new Date().getFullYear();

    const monthSelectRef = useRef<HTMLDivElement>(null);
    const yearSelectRef = useRef<HTMLDivElement>(null);

    // Преобразуем значения в строки для Select компонента
    const months = [
        { value: '1', label: 'Январь' },
        { value: '2', label: 'Февраль' },
        { value: '3', label: 'Март' },
        { value: '4', label: 'Апрель' },
        { value: '5', label: 'Май' },
        { value: '6', label: 'Июнь' },
        { value: '7', label: 'Июль' },
        { value: '8', label: 'Август' },
        { value: '9', label: 'Сентябрь' },
        { value: '10', label: 'Октябрь' },
        { value: '11', label: 'Ноябрь' },
        { value: '12', label: 'Декабрь' },
    ];

    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 101 }, (_, i) => {
        const yearValue = currentYear - 100 + i;
        return { 
            value: yearValue.toString(), // Преобразуем в строку
            label: yearValue.toString() 
        };
    });

    // Функция для открытия селектора через клик на контейнер
    const handleMonthContainerClick = () => {
        if (monthSelectRef.current) {
            monthSelectRef.current.click();
        }
    };

    const handleYearContainerClick = () => {
        if (yearSelectRef.current) {
            yearSelectRef.current.click();
        }
    };

    return (
        <div
            className={`${styles.container} ${className}`}
            role='group'
            aria-label='Выбор месяца и года'
        >
            {/* Контейнер для селектора месяца и иконки */}
            <div
                className={styles.selectGroup}
                onClick={handleMonthContainerClick}
            >
                <div ref={monthSelectRef} className={styles.selectMonth}>
                    <SelectWithArrowIcon
                        value={safeMonth.toString()} // конвертируем в string
                        options={months}
                        onChange={(value) => onMonthChange(parseInt(value))}
                        iconPosition="right"
                        iconSize={24}
                        className={styles.selectMonth}
                    />
                </div>
            </div>
            {/* Контейнер для селектора года и иконки */}
            <div
                className={styles.selectGroup}
                onClick={handleYearContainerClick}
            >
                <div ref={yearSelectRef} className={styles.selectYears}>
                    <SelectWithArrowIcon
                        value={safeYear.toString()} // конвертируем в string
                        options={years}
                        onChange={(value) => onYearChange(parseInt(value))}
                        iconPosition="right"
                        iconSize={24}
                        className={styles.selectYears}
                    />
                </div>
            </div>
        </div>
    );
};

            export default MonthYearSelector;