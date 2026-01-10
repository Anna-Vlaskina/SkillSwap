import React from 'react';
import { Logo } from '@/shared/ui/logo';
import { Icon } from '@/shared/ui/icon';
import { HeaderFormProps } from '../Header.types';
import styles from './HeaderForm.module.css';

export const HeaderForm: React.FC<HeaderFormProps> = ({ 
    onLogoClick, 
    onClose, 
    className 
}) => {
    return (
        <header className={`${styles.header} ${className || ''}`}>
            {/* Используем тот же подход, что и в других типах хедера */}
            <div className={styles.left}>
                <Logo text="SkillSwap" onClick={onLogoClick} />
            </div>
            
            <div className={styles.right}>
                <div 
                    className={styles.closeBtn} 
                    onClick={onClose} 
                    role="button" 
                    tabIndex={0}
                    aria-label="Закрыть"
                >
                    <span className={styles.closeText}>Закрыть</span>
                    <Icon name="cross" size={24} />
                </div>
            </div>
        </header>
    );
};