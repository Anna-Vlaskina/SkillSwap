import React, { useState } from 'react';
import { HeaderAuth } from '@/widgets/Layout/Header';
import { Footer } from '@/widgets/Layout/Footer';
import { UserCardsList } from '@/widgets/user-cards-list';
import { User } from '@/entities/User/model/types';
import styles from './FavoritesPage.module.css';

export interface FavoritesPageProps {
  user?: User;
  className?: string;
  onLogoClick?: () => void;
  onSearch?: (value: string) => void;
  onThemeToggle?: () => void;
  onNotifications?: () => void;
  onLikes?: () => void;
  onProfile?: () => void;
  onUserClick?: (userId: number) => void;
  onLikeClick?: (userId: number) => void;
  searchValue?: string;
  loadFavorites?: (params: {
    page: number;
    limit: number;
    sortOptions?: Array<{ field: string; direction: 'asc' | 'desc' }>;
  }) => Promise<User[]>;
}

const DEFAULT_USER: User = {
  id: 0,
  name: 'Гость',
  avatar: '',
  city: '',
  email: '',
  gender: 'male',
  birthDate: '',
  age: '',
  about: '',
  password: '',
};

export const FavoritesPage: React.FC<FavoritesPageProps> = ({
  user,
  className,
  onLogoClick,
  onSearch,
  onThemeToggle,
  onNotifications,
  onLikes,
  onProfile,
  onUserClick,
  onLikeClick,
  searchValue,
  loadFavorites,
}) => {
  const activeUser = user ?? DEFAULT_USER;
  const [hasUsers, setHasUsers] = useState<boolean | null>(null);

  const defaultLoadFavorites = async ({
    page,
    limit,
  }: {
    page: number;
    limit: number;
  }): Promise<User[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return [];
  };

  const loadUsersWithTracking = async (params: {
    page: number;
    limit: number;
  }): Promise<User[]> => {
    const users = await (loadFavorites || defaultLoadFavorites)(params);
    if (
      hasUsers === null ||
      (hasUsers === false && users.length > 0) ||
      (hasUsers === true && users.length === 0)
    ) {
      setHasUsers(users.length > 0);
    }
    return users;
  };

  return (
    <div className={`${styles.page} ${className || ''}`}>
      <HeaderAuth
        user={{
          name: activeUser.name,
          avatar: activeUser.avatar,
        }}
        onLogoClick={onLogoClick}
        onSearch={onSearch}
        onThemeToggle={onThemeToggle}
        onNotifications={onNotifications}
        onLikes={onLikes}
        onProfile={onProfile}
        searchValue={searchValue}
      />

      <main className={styles.main}>
        {hasUsers !== false && <h1 className={styles.title}>Избранное</h1>}

        <UserCardsList
          loadUsers={loadUsersWithTracking}
          initialLimit={12}
          showShowAllButton={false}
          onUserClick={onUserClick}
          onLikeClick={onLikeClick}
          listId="favorites"
          className={styles.favoritesList}
        />
      </main>

      <div className={styles.footer}>
          <Footer />
      </div>
    </div>
  );
};
