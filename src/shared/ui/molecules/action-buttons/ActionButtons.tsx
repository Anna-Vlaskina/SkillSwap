import React from 'react';
import { ButtonUI } from '../../button';
import { ActionButtonsProps } from './types';
import styles from './ActionButtons.module.css';

export const ActionsButtons: React.FC<ActionButtonsProps> = ({
    leftButton,
    rightButton,
    className = '',
}) => {
    return (
        <div 
        className={`${styles.container} ${className}`}
        role='group'
        aria-label="Группа кнопок действий"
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
