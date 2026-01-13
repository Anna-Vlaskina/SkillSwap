// src/widgets/Layout/Header/HeaderAuth/HeaderAuth.tsx
import React, { useEffect, useState } from 'react';
import { Logo } from '@/shared/ui/logo';
import { Icon } from '@/shared/ui/icon';
import { SearchInput } from '@/shared/ui/molecules/SearchInput/SearchInput';
import AvatarUI from '@/shared/ui/avatar/Avatar';
import { UserName } from '@/shared/ui/user-name';
import { LikeButton } from '@/shared/ui/likeButton';
import AllSkillsDropDown from '@/shared/ui/molecules/allSkillsDropDown/allSkills';
import { HeaderAuthProps } from '../Header.types';
import styles from './HeaderAuth.module.css';

import { userApi } from '@/entities/User/api/UserApi';

interface UserData {
  name: string;
  avatar: string;
}

export const HeaderAuth: React.FC<HeaderAuthProps> = props => {
  const {
    onLogoClick,
    onSearch,
    onThemeToggle,
    onNotifications,
    onLikes,
    onProfile,
    userId,
    searchValue,
    className,
  } = props;

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const loadUser = async () => {
      if (!userId) return;

      try {
        setIsLoading(true);
        setError(false);

        const response = await userApi.getById(userId);

        setUserData(response);
      } catch (err) {
        setError(true);
      } finally {
        setIsLoading(false);
      }
    };

    loadUser();
  }, [userId]);

  if (!userId) return null;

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
            <LikeButton liked={false} onToggle={() => onLikes?.()} />
          </div>
        </div>

        <div className={styles.profile} onClick={onProfile}>
          {isLoading ? (
            <div className={styles.loader}>...</div>
          ) : error ? (
            <div className={styles.error}>Ошибка</div>
          ) : (
            <>
              {/* Используем данные из стейта userData */}
              <UserName name={userData?.name || 'Гость'} size="sm" />
              <AvatarUI src={userData?.avatar} size="small" alt={userData?.name} />
            </>
          )}
        </div>
      </div>
    </header>
  );
};
