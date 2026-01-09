// src/widgets/Layout/Header/HeaderUnauth/HeaderUnauth.tsx
import React, { useState } from 'react';
import { Logo } from '@/shared/ui/logo';
import { Icon } from '@/shared/ui/icon';
import { SearchInput } from '@/shared/ui/molecules/SearchInput/SearchInput';
import { ActionButtons } from '@/shared/ui/molecules/action-buttons'; 
import AllSkillsDropDown from '@/shared/ui/molecules/allSkillsDropDown/allSkills';
import { HeaderUnauthProps } from '../Header.types';
import styles from './HeaderUnauth.module.css';

export const HeaderUnauth: React.FC<HeaderUnauthProps> = (props) => {
    const {
        onLogoClick,
        onSearch,
        onThemeToggle,
        onLogin,
        onRegister,
        searchValue,
        className
    } = props;

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className={`${styles.header} ${className || ''}`}>
            <div className={styles.left}>
                <Logo text="SkillSwap" onClick={onLogoClick} />
                <nav className={styles.nav}>
                    <span className={styles.navLink}>О проекте</span>
                    <div className={styles.navLink} onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        <span>Все навыки</span>
                        <Icon name="chevron-down" size={16} />
                        {isMenuOpen && (
                            <div className={styles.dropDownContainer}>
                                <AllSkillsDropDown />
                            </div>
                        )}
                    </div>
                </nav>
            </div>

            <div className={styles.center}>
                <SearchInput
                    placeholder="Искать навык"
                    value={searchValue || ''}
                    onChange={onSearch || (() => {})}
                    className={styles.searchInput}
                />
            </div>

            <div className={styles.right}>
                <button onClick={onThemeToggle} className={styles.themeToggle}>
                    <Icon name="moon" size={24} />
                </button>
                
                <div className={styles.authActions}>
                    <ActionButtons 
                        leftButton={{
                            label: "Войти",
                            onClick: onLogin || (() => {}),
                            variant: "outlined"
                        }}
                        rightButton={{
                            label: "Зарегистрироваться",
                            onClick: onRegister || (() => {}),
                            variant: "filled"
                        }}
                        gap="sm"
                    />
                </div>
            </div>
        </header>
    );
};