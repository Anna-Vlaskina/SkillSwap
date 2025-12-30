import React from 'react';
import {Select} from '../../../ui/select';
import { Icon } from '../../icon';
import {MonthYearSelectorProps} from './types';
import styles from './MonthYearSelector.module.css'
import { useRef } from 'react';

export const MonthYearSelector: React.FC<MonthYearSelectorProps> = ({
    month,
    year,
    onMonthChange,
    onYearChange,
    className = '',
}) => {
    const safeMonth = month ?? 1;
    const safeYear = year ?? new Date().getFullYear();
    
    // Рефы для селекторов
    const monthSelectRef = useRef<HTMLDivElement>(null);
    const yearSelectRef = useRef<HTMLDivElement>(null);
    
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
    const years = Array.from({length: 101}, (_, i) => {
        const yearValue = currentYear - 100 + i;
        return { value: yearValue, label: yearValue.toString()};
    });

    // Функция для открытия селектора через клик на контейнер
    const handleMonthContainerClick = () => {
        if (monthSelectRef.current) {
            // Кликаем на сам контейнер селектора
            monthSelectRef.current.click();
        }
    };

    const handleYearContainerClick = () => {
        if (yearSelectRef.current) {
            // Кликаем на сам контейнер селектора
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
                    <Select 
                        value={safeMonth}
                        options={months}
                        onChange={(value) => onMonthChange(value as number)}
                        className={styles.select}
                        aria-label='Выбор месяца'
                    />
                </div>
                <Icon 
                    name="chevron-down" 
                    size={20} 
                    className={styles.icon}
                />
            </div>
            
            {/* Контейнер для селектора года и иконки */}
            <div 
                className={styles.selectGroup}
                onClick={handleYearContainerClick}
            >
                <div ref={yearSelectRef} className={styles.selectYears}>
                    <Select 
                        value={safeYear}
                        options={years}
                        onChange={(value) => onYearChange(value as number)}
                        className={styles.select}
                        aria-label='Выбор года'
                    />
                </div>
                <Icon 
                    name="chevron-down" 
                    size={20} 
                    className={styles.icon}
                />
            </div>
        </div>
    );
};

export default MonthYearSelector;