import React from 'react';
import { Logo } from '@/shared/ui/logo';
import { ButtonUI } from '@/shared/ui/button'; 
import { Icon } from '@/shared/ui/icon';
import Input from '@/shared/ui/input/Input';
import { HeaderUnauthProps } from '../Header.types';
import styles from './HeaderUnauth.module.css';

export const HeaderUnauth: React.FC<HeaderUnauthProps> = (props) => {
    const {
        onLogoClick,
        onSkillSelect,
        onSearch,
        onThemeToggle,
        onLogin,
        onRegister,
        searchValue,
        className
    } = props;

    return (
        <header className={`${styles.header} ${className || ''}`}>
            <div className={styles.left}>
                {/* Logo требует 'text' */}
                <Logo text="SkillSwap" onClick={onLogoClick} />
                
                <nav className={styles.nav}>
                    <span className={styles.navLink}>О проекте</span>
                    <div className={styles.navLink} onClick={() => onSkillSelect?.('all')}>
                        <span>Все навыки</span>
                        {/* Icon требует 'name' */}
                        <Icon name="chevron-down" size={16} />
                    </div>
                </nav>
            </div>

            <div className={styles.center}>
                <Input
                    placeholder="Искать навык"
                    value={searchValue || ''} // Защита от undefined для InputProps
                    onChange={(val) => onSearch?.(val)}
                    fullWidth
                    icon={<Icon name="search" size={20} />}
                />
            </div>

            <div className={styles.right}>
                <div onClick={onThemeToggle} className={styles.themeToggle}>
                    <Icon name="moon" size={24} />
                </div>
                
                {/* ButtonUI требует 'label' и 'variant' */}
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
        </header>
    );
};