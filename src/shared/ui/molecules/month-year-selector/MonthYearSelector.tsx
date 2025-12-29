import React from 'react';
import {Select} from '../../../ui/select';
import {MonthYearSelectorProps} from './types';
import styles from './MonthYearSelector.module.css'

export const MonthYearSelector: React.FC<MonthYearSelectorProps> = ({
    month,
    year,
    onMonthChange,
    onYearChange,
    className = '',
}) => {

    const safeMonth = month ?? 1;
    const safeYear = year ?? new Date().getFullYear();

    const months = [
        { value: 1, label: 'Январь'},
        { value: 2, label: 'Февраль'},
        { value: 3, label: 'Март'},
        { value: 4, label: 'Апрель'},
        { value: 5, label: 'Май'},
        { value: 6, label: 'Июнь'},
        { value: 7, label: 'Июль'},
        { value: 8, label: 'Август'},
        { value: 9, label: 'Сентябрь'},
        { value: 10, label: 'Октябрь'},
        { value: 11, label: 'Ноябрь'},
        { value: 12, label: 'Декабрь'},
    ];

    const currentYear = new Date().getFullYear();
    const years = Array.from({length: 21}, (_, i) => {
        const yearValue = currentYear - 10 + i;
        return { value: yearValue, label: yearValue.toString()};
    });

    return (
        <div 
        className={`${styles.container} ${className}`}
        role='group'
        aria-label='Выбор месяца и года'
        >
            <Select 
            value={safeMonth}
            options={months}
            onChange={(value) => onMonthChange(value as number)}
            className={styles.select}
            aria-label='Выбор месяца'
            />

            <Select 
            value={safeYear}
            options={years}
            onChange={(value) => onYearChange(value as number)}
            className={styles.select}
            aria-label='Выбор года'
            />
        </div>
    )


}

export default MonthYearSelector;