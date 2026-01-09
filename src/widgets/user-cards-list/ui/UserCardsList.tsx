import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ScrollContainerUI } from '@/shared/ui/scrollContainer';
import { UserCard } from '@/widgets/UserCard';
import { User } from '@/entities/User/model/types'; // Используем реальный тип User
import { useInfiniteScroll } from '@/shared/hooks/useInfiniteScroll';
import { ButtonUI } from '@/shared/ui/button';
import styles from './UserCardsList.module.css';

interface SortOption {
  field: string;
  direction: 'asc' | 'desc';
}

interface UserCardsListProps {
  /** Функция для загрузки пользователей (page, limit, sortOptions) */
  loadUsers: (params: {
    page: number;
    limit: number;
    sortOptions?: SortOption[];
  }) => Promise<User[]>;

  /** Начальное количество карточек (для главной страницы) */
  initialLimit?: number;

  /** Показывать ли кнопку "Смотреть всех" */
  showShowAllButton?: boolean;

  /** Текст кнопки "Смотреть всех" */
  showAllButtonText?: string;

  /** Опции сортировки (будет использоваться в будущем) */
  sortOptions?: SortOption[];

  /** Колбек при клике на карточку */
  onUserClick?: (userId: number) => void;

  /** Колбек при клике на лайк */
  onLikeClick?: (userId: number) => void;

  /** Идентификатор списка для ключей */
  listId?: string;

  /** Заголовок раздела */
  title?: string;

  /** Дополнительный CSS класс */
  className?: string;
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
  const formatUserForCard = useCallback((user: User) => ({
    id: user.id,                    // number
    name: user.name,
    avatarUrl: user.avatar,         // avatar → avatarUrl
    age: user.age,                  // string
    location: user.city,            // city → location
    isLiked: false,                 // по умолчанию
    title: user.about?.split(' ').slice(0, 3).join(' ') || '', // из about
    rating: 4.5,
    reviewsCount: 12,
  }), []);

  // Загрузка пользователей
  const fetchUsers = useCallback(async (
    pageNum: number, 
    limit: number, 
    reset = false
  ) => {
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
  }, [loadUsers, sortOptions, isLoading]);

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
  const handleLikeClick = useCallback((userId: number) => {
    onLikeClick?.(userId);
    // Лайк обрабатывается внутри UserCard, здесь только колбек
  }, [onLikeClick]);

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
        className={styles.scrollContainer}
      >
        <div className={styles.grid}>
          {usersToShow.map((user, index) => {
            const formattedUser = formatUserForCard(user);
            
            return (
              <div key={`${listId}-${user.id}-${index}`} className={styles.cardWrapper}>
                <UserCard
                  user={formattedUser}
                  // Навыки НЕ передаем - UserCard сам загрузит через API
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