import React, { useState } from 'react';
import { Logo } from '@/shared/ui/logo';
import { Icon } from '@/shared/ui/icon';
import { ActionButtons } from '@/shared/ui/molecules/action-buttons';
import AllSkillsDropDown from '@/shared/ui/molecules/allSkillsDropDown/allSkills';
import { HeaderUnauthFilteredProps } from '../Header.types';
import styles from './HeaderUnauthFiltered.module.css';

export const HeaderUnauthFiltered: React.FC<HeaderUnauthFilteredProps> = (props) => {
    const { 
        onLogoClick, 
        onThemeToggle, 
        onLogin, 
        onRegister, 
        className 
    } = props;

    // Состояние для открытия выпадающего списка навыков
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className={`${styles.header} ${className || ''}`}>
            <div className={styles.left}>
                {/* Логотип проекта */}
                <Logo text="SkillSwap" onClick={onLogoClick} />
                
                <nav className={styles.nav}>
                    <span className={styles.navLink}>О проекте</span>
                    
                    {/* Кнопка открытия дропдауна навыков */}
                    <div 
                        className={`${styles.navLink} ${isMenuOpen ? styles.active : ''}`} 
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        <span>Все навыки</span>
                        <Icon name="chevron-down" size={16} />
                        
                        {/* Молекула выпадающего списка */}
                        {isMenuOpen && (
                            <div className={styles.dropDownContainer}>
                                <AllSkillsDropDown />
                            </div>
                        )}
                    </div>
                </nav>
            </div>

            <div className={styles.right}>
                {/* Иконка смены темы */}
                <button 
                    onClick={onThemeToggle} 
                    className={styles.themeToggle} 
                    aria-label="Сменить тему"
                >
                    <Icon name="moon" size={24} />
                </button>
                
                {/* Группа кнопок авторизации через ActionButtons */}
                <div className={styles.actions}>
                    <ActionButtons 
                        leftButton={{
                            label: "Войти",
                            onClick: onLogin || (() => {}),
                            variant: "outlined",
                            minWidth: "100px"
                        }}
                        rightButton={{
                            label: "Зарегистрироваться",
                            onClick: onRegister || (() => {}),
                            variant: "filled",
                            minWidth: "180px"
                        }}
                        gap="sm"
                        justify="end"
                    />
                </div>
            </div>
        </header>
    );
};