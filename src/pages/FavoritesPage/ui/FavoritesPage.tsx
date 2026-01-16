import React, { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeaderAuth } from '@/widgets/Layout/Header';
import { Footer } from '@/widgets/Layout/Footer';
import { UserCardsList } from '@/widgets/user-cards-list';
import { User } from '@/entities/User/model/types';
import { userApi } from '@/entities/User/api/UserApi';
import { useAuth } from '@/features/auth';
import { useDispatch, useSelector } from 'react-redux';
import {
  initializeFavorites,
  selectFavoritesStatus,
  selectLikedSkillIds,
} from '@/features/favorites/model/slice';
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
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user: authUser } = useAuth();
  const activeUser = authUser ?? user ?? DEFAULT_USER;
  const [hasUsers, setHasUsers] = useState<boolean | null>(null);
  const favoritesStatus = useSelector(selectFavoritesStatus);
  const likedUserIds = useSelector(selectLikedSkillIds);

  useEffect(() => {
    if (favoritesStatus === 'idle') {
      dispatch(initializeFavorites());
    }
  }, [dispatch, favoritesStatus]);

  const handleLogoClick = useCallback(() => {
    (onLogoClick ?? (() => navigate('/')))();
  }, [navigate, onLogoClick]);

  const handleProfile = useCallback(() => {
    (onProfile ?? (() => navigate('/profile/details')))();
  }, [navigate, onProfile]);

  const handleLikes = useCallback(() => {
    (onLikes ?? (() => navigate('/favorites')))();
  }, [navigate, onLikes]);

  const loadFavoritesFromStorage = async ({
    page,
    limit,
  }: {
    page: number;
    limit: number;
  }): Promise<User[]> => {
    const allUsers = await userApi.getAll();
    const usersById = new Map(allUsers.map(current => [current.id, current]));
    const favorites = likedUserIds
      .map(userId => usersById.get(userId))
      .filter(Boolean) as User[];
    const start = (page - 1) * limit;
    return favorites.slice(start, start + limit);
  };

  const loadUsersWithTracking = async (params: {
    page: number;
    limit: number;
  }): Promise<User[]> => {
    const users = await (loadFavorites || loadFavoritesFromStorage)(params);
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

      {activeUser.id ? (
        <HeaderAuth
          userId={activeUser.id}
          onLogoClick={handleLogoClick}
          onSearch={onSearch}
          onThemeToggle={onThemeToggle}
          onNotifications={onNotifications}
          onLikes={handleLikes}
          onProfile={handleProfile}
          searchValue={searchValue}
        />
      ) : null}

      <main className={styles.main}>
        {hasUsers !== false && <h1 className={styles.title}>Избранное</h1>}

        <UserCardsList
          loadUsers={loadUsersWithTracking}
          initialLimit={12}
          showExpandButton={false}          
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
