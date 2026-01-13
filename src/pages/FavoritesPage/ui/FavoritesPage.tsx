import React from 'react';
import { HeaderAuth } from '@/widgets/Layout/Header';
import { Footer } from '@/widgets/Layout/Footer';
import { UserCardsList } from '@/widgets/user-cards-list';
import { User } from '@/entities/User/model/types';
import styles from './FavoritesPage.module.css';

export interface FavoritesPageProps {
  user: User;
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
  /** Функция для загрузки избранных пользователей */
  loadFavorites?: (params: {
    page: number;
    limit: number;
    sortOptions?: Array<{ field: string; direction: 'asc' | 'desc' }>;
  }) => Promise<User[]>;
}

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
  // Функция по умолчанию для загрузки избранных пользователей
  const defaultLoadFavorites = async ({
    page,
    limit,
  }: {
    page: number;
    limit: number;
    sortOptions?: Array<{ field: string; direction: 'asc' | 'desc' }>;
  }): Promise<User[]> => {
    // Моковая реализация - в реальном приложении здесь будет API вызов
    await new Promise((resolve) => setTimeout(resolve, 500));
    return [];
  };

  return (
    <div className={`${styles.page} ${className || ''}`}>
      <HeaderAuth
        user={{
          name: user.name,
          avatar: user.avatar,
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
        <h1 className={styles.title}>Избранное</h1>
        <UserCardsList
          loadUsers={loadFavorites || defaultLoadFavorites}
          title="Избранное"
          initialLimit={12}
          showShowAllButton={false}
          onUserClick={onUserClick}
          onLikeClick={onLikeClick}
          listId="favorites"
        />
      </main>

      <Footer />
    </div>
  );
};
