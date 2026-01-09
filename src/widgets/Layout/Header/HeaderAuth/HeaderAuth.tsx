// src/widgets/Layout/Header/HeaderAuth/HeaderAuth.tsx
import React, { useState } from 'react';
import { Logo } from '@/shared/ui/logo';
import { Icon } from '@/shared/ui/icon';
import { SearchInput } from '@/shared/ui/molecules/SearchInput/SearchInput'; 
import AvatarUI from '@/shared/ui/avatar/Avatar'; 
import { UserName } from '@/shared/ui/user-name'; 
import { LikeButton } from '@/shared/ui/likeButton';
import AllSkillsDropDown from '@/shared/ui/molecules/allSkillsDropDown/allSkills';
import { HeaderAuthProps } from '../Header.types';
import styles from './HeaderAuth.module.css';

export const HeaderAuth: React.FC<HeaderAuthProps> = (props) => {
    const {
        onLogoClick,
        onSearch,
        onThemeToggle,
        onNotifications,
        onLikes,
        onProfile,
        user,
        searchValue,
        className
    } = props;

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    if (!user) return null;

    return (
        <header className={`${styles.header} ${className || ''}`}>
            <div className={styles.left}>
                <Logo text="SkillSwap" onClick={onLogoClick} />
                <nav className={styles.nav}>
                    <span className={styles.navLink}>О проекте</span>
                    <div 
                        className={`${styles.navLink} ${isMenuOpen ? styles.active : ''}`} 
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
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
                    // Фикс: передаем пустую функцию, если onSearch undefined
                    onChange={onSearch || (() => {})} 
                    className={styles.searchInput}
                />
            </div>

            <div className={styles.right}>
                <div className={styles.iconsGroup}>
                    <button onClick={onThemeToggle} className={styles.iconBtn} aria-label="Сменить тему">
                        <Icon name="moon" size={24} />
                    </button>
                    <button onClick={onNotifications} className={styles.iconBtn} aria-label="Уведомления">
                        <Icon name="notification" size={24} />
                    </button>
                    <div className={styles.iconBtn}>
                        <LikeButton 
                            liked={false} 
                            onToggle={() => onLikes?.()} 
                        />
                    </div>
                </div>

                <div className={styles.profile} onClick={onProfile}>
                    <UserName name={user.name} size="sm" />
                    <AvatarUI src={user.avatar} size="small" alt={user.name} />
                </div>
            </div>
        </header>
    );
};