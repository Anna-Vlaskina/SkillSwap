import React from 'react';
import { Logo } from '@/shared/ui/logo';
import { Icon } from '@/shared/ui/icon';
import Input from '@/shared/ui/input/Input';
import AvatarUI from '@/shared/ui/avatar/Avatar'; 
import { UserName } from '@/shared/ui/user-name'; 
import { LikeButton } from '@/shared/ui/likeButton';
import { HeaderAuthProps } from '../Header.types';
import styles from './HeaderAuth.module.css';

export const HeaderAuth: React.FC<HeaderAuthProps> = (props) => {
    const {
        onLogoClick,
        onSkillSelect,
        onSearch,
        onThemeToggle,
        onNotifications,
        onLikes,
        onProfile,
        user,
        searchValue,
        className
    } = props;

    // Предотвращаем падение, если user не передан
    if (!user) return null;

    return (
        <header className={`${styles.header} ${className || ''}`}>
            <div className={styles.left}>
                <Logo text="SkillSwap" onClick={onLogoClick} />
                <nav className={styles.nav}>
                    <span className={styles.navLink}>О проекте</span>
                    <div className={styles.navLink} onClick={() => onSkillSelect?.('all')}>
                        <span>Все навыки</span>
                        <Icon name="chevron-down" size={16} />
                    </div>
                </nav>
            </div>

            <div className={styles.center}>
                <Input
                    placeholder="Искать навык"
                    value={searchValue || ''}
                    onChange={(val) => onSearch?.(val)}
                    fullWidth
                    // Убедись, что иконка поиска центрирована в самом Input
                    icon={<Icon name="search" size={20} />}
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
                    {/* name для компонента UserName */}
                    <UserName name={user.name} size="sm" />
                    {/* size="small" согласно твоему комментарию */}
                    <AvatarUI src={user.avatar} size="small" alt={user.name} />
                </div>
            </div>
        </header>
    );
};