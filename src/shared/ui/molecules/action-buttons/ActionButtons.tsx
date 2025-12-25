import React from 'react';
import { ButtonUI } from '../../button';
import { ActionButtonsProps } from './types';
import styles from './ActionButtons.module.css';

export const ActionButtons: React.FC<ActionButtonsProps> = ({
    leftButton,
    rightButton,
    className = '',
    gap = '8px',
    width = '100%'

}) => {
    return (
        <div 
        className={`${styles.container} ${className}`}
        role='group'
        aria-label="Группа кнопок действий"
        style={{ 
            gap: typeof gap === 'number' ? `${gap}px` : gap,
            width 
          }}
        >
            <ButtonUI 
            {...leftButton}
            />
            <ButtonUI 
            {...rightButton}
            />
        </div>
    )
}
