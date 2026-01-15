import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ScrollContainerUI } from '@/shared/ui/scrollContainer';
import { UserCard } from '@/widgets/UserCard';
import { User } from '@/entities/User/model/types';
import { useInfiniteScroll } from '@/shared/hooks/useInfiniteScroll';
import { ButtonUI } from '@/shared/ui/button';
import styles from './UserCardsList.module.css';

interface SortOption {
  field: string;
  direction: 'asc' | 'desc';
}

export interface UserCardsListProps {
  loadUsers: (params: {
    page: number;
    limit: number;
    sortOptions?: SortOption[];
  }) => Promise<User[]>;
  initialLimit?: number;
  showShowAllButton?: boolean;
  showAllButtonText?: string;
  sortOptions?: SortOption[];
  onUserClick?: (userId: number) => void;
  onLikeClick?: (userId: number) => void;
  listId?: string;
  title?: string;
  className?: string;
  scrollClassName?: string;
  gridClassName?: string;
}

export const UserCardsList: React.FC<UserCardsListProps> = ({
  loadUsers,
  initialLimit = 6,
  showShowAllButton = false,
  showAllButtonText = 'Смотреть всех',
  sortOptions,
  onUserClick,
  onLikeClick,
  listId = 'default',
  title,
  className = '',
  scrollClassName = '',
  gridClassName = '',
}) => {
  const [users, setUsers] = useState<User[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const scrollTriggerRef = useRef<HTMLDivElement>(null);

  // Преобразование User из entities в формат для UserCard
  const formatUserForCard = useCallback((user: User) => {
    // Приведение типа для доступа к дополнительным полям
    const userAny = user as any;

    return {
      id: user.id,
      name: user.name,
      avatar: user.avatar, // Исправлено: avatar вместо avatarUrl
      age: userAny.age || 0,
      city: userAny.city || '',
      isLiked: userAny.isLiked || false,
      title: user.about?.split(' ').slice(0, 3).join(' ') || '',
      rating: userAny.rating || 4.5,
      reviewsCount: userAny.reviewsCount || 12,
      gender: user.gender,
      email: user.email,
      birthDate: user.birthDate,
      about: user.about,
    };
  }, []);

  // Загрузка пользователей
  const fetchUsers = useCallback(
    async (pageNum: number, limit: number, reset = false) => {
      if (isLoading) return;

      setIsLoading(true);
      setError(null);

      try {
        const newUsers = await loadUsers({
          page: pageNum,
          limit,
          sortOptions,
        });

        if (newUsers.length === 0) {
          setHasMore(false);
        } else {
          if (reset) {
            setUsers(newUsers);
          } else {
            setUsers(prev => [...prev, ...newUsers]);
          }

          if (newUsers.length < limit) {
            setHasMore(false);
          }
        }
      } catch (err) {
        setError('Не удалось загрузить пользователей');
        console.error('Ошибка загрузки пользователей:', err);
      } finally {
        setIsLoading(false);
        setIsInitialLoading(false);
      }
    },
    [loadUsers, sortOptions, isLoading]
  );

  // Первоначальная загрузка
  useEffect(() => {
    const loadInitialData = async () => {
      await fetchUsers(1, initialLimit, true);
      setPage(2);
    };

    loadInitialData();
  }, []);

  // Загрузка следующей страницы
  const loadMore = useCallback(async () => {
    if (!isLoading && hasMore) {
      await fetchUsers(page, 12);
      setPage(prev => prev + 1);
    }
  }, [page, isLoading, hasMore, fetchUsers]);

  // Бесконечная прокрутка
  useInfiniteScroll({
    target: scrollTriggerRef,
    onLoadMore: loadMore,
    hasMore: hasMore && showAll,
    enabled: showAll,
    isLoading,
    rootMargin: '100px',
  });

  // Обработчик кнопки "Смотреть всех"
  const handleShowAll = useCallback(() => {
    setShowAll(true);
    // Если уже есть данные, загружаем следующую страницу
    if (users.length <= initialLimit && hasMore) {
      loadMore();
    }
  }, [users.length, initialLimit, hasMore, loadMore]);

  // Обработчик клика по лайку
  const handleLikeClick = useCallback(
    (userId: number) => {
      onLikeClick?.(userId);
    },
    [onLikeClick]
  );

  // Пользователи для отображения
  const usersToShow = showAll ? users : users.slice(0, initialLimit);

  // Загрузка
  if (isInitialLoading) {
    return (
      <div className={`${styles.container} ${className}`}>
        {title && <h2 className={styles.title}>{title}</h2>}
        <div className={styles.loading}>
          <p>Загрузка...</p>
        </div>
      </div>
    );
  }

  // Ошибка
  if (error) {
    return (
      <div className={`${styles.container} ${className}`}>
        {title && <h2 className={styles.title}>{title}</h2>}
        <div className={styles.error}>
          <p>{error}</p>
          <ButtonUI
            label="Повторить"
            variant="outlined"
            onClick={() => {
              setIsInitialLoading(true);
              fetchUsers(1, initialLimit, true);
            }}
          />
        </div>
      </div>
    );
  }

  // Пустой список
  if (users.length === 0) {
    return (
      <div className={`${styles.container} ${className}`}>
        {title && <h2 className={styles.title}>{title}</h2>}
        <div className={styles.empty}>
          <p>Пользователи не найдены</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.container} ${className}`}>
      {title && <h2 className={styles.title}>{title}</h2>}

      <ScrollContainerUI
        variant="scrollsite"
        className={`${styles.scrollContainer} ${scrollClassName}`.trim()}
      >
        <div className={`${styles.grid} ${gridClassName}`.trim()}>
          {usersToShow.map((user, index) => {
            const formattedUser = formatUserForCard(user);
            const userAny = user as any; // Для доступа к навыкам

            return (
              <div key={`${listId}-${user.id}-${index}`} className={styles.cardWrapper}>
                <UserCard
                  user={formattedUser}
                  learnSkills={userAny.learnSkills || []} // Передаем навыки
                  teachSkills={userAny.teachSkills || []} // Передаем навыки
                  isLiked={formattedUser.isLiked}
                  onLikeClick={() => handleLikeClick(user.id)}
                  onUserClick={() => onUserClick?.(user.id)}
                  maxSkillsToShow={3}
                />
              </div>
            );
          })}
        </div>

        {/* Кнопка "Смотреть всех" */}
        {!showAll && showShowAllButton && users.length >= initialLimit && (
          <div className={styles.showAllContainer}>
            <ButtonUI
              label={showAllButtonText}
              variant="outlined"
              onClick={handleShowAll}
              disabled={isLoading}
            />
          </div>
        )}

        {/* Индикатор загрузки при бесконечной прокрутке */}
        {showAll && isLoading && (
          <div className={styles.loadingMore}>
            <p>Загрузка...</p>
          </div>
        )}

        {/* Триггер для Intersection Observer */}
        {showAll && hasMore && !isLoading && (
          <div ref={scrollTriggerRef} className={styles.scrollTrigger} />
        )}

        {/* Конец списка */}
        {showAll && !hasMore && users.length > 0 && (
          <div className={styles.endMessage}>
            <p>Вы просмотрели всех пользователей</p>
          </div>
        )}
      </ScrollContainerUI>
    </div>
  );
};
