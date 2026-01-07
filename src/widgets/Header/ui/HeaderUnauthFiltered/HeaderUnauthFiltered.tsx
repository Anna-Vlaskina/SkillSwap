import React from 'react';
import { Logo } from '@/shared/ui/logo';
import { ButtonUI } from '@/shared/ui/button'; 
import { Icon } from '@/shared/ui/icon';
import { HeaderUnauthFilteredProps } from '../Header.types';
import styles from './HeaderUnauthFiltered.module.css';

export const HeaderUnauthFiltered: React.FC<HeaderUnauthFilteredProps> = (props) => {
    const {
        onLogoClick,
        onSkillSelect,
        onThemeToggle,
        onLogin,
        onRegister,
        className
    } = props;

    return (
        <header className={`${styles.header} ${className || ''}`}>
            <div className={styles.left}>
                {/* Логотип проекта */}
                <Logo text="SkillSwap" onClick={onLogoClick} />
                
                <nav className={styles.nav}>
                    <span className={styles.navLink}>О проекте</span>
                    {/* Дропдаун "Все навыки" (Тип 2) */}
                    <div className={styles.navLink} onClick={() => onSkillSelect?.('all')}>
                        <span>Все навыки</span>
                        <Icon name="chevron-down" size={16} />
                    </div>
                </nav>
            </div>

            <div className={styles.right}>
                {/* Иконка смены темы */}
                <div className={styles.themeToggle} onClick={onThemeToggle}>
                    <Icon name="moon" size={24} />
                </div>
                
                <div className={styles.actions}>
                    {/* Кнопки авторизации (ActionButtons) */}
                    <ButtonUI 
                        variant="outlined" 
                        label="Войти" 
                        onClick={onLogin} 
                    />
                    
                    <ButtonUI 
                        variant="filled" 
                        label="Зарегистрироваться" 
                        onClick={onRegister} 
                    />
                </div>
            </div>
        </header>
    );
};