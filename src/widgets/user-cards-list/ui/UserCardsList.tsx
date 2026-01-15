import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ScrollContainerUI } from '@/shared/ui/scrollContainer';
import { UserCard } from '@/widgets/UserCard';
import { User } from '@/entities/User/model/types';
import { useInfiniteScroll } from '@/shared/hooks/useInfiniteScroll';
import { ButtonUI } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';
import { Heading } from '@/shared/ui/heading';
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
  sortOptions?: SortOption[];
  onUserClick?: (userId: number) => void;
  onLikeClick?: (userId: number) => void;
  listId?: string;
  title?: string;
  showExpandButton?: boolean;
  expandButtonText?: string;
  className?: string;
  scrollClassName?: string;
  gridClassName?: string;
}

export const UserCardsList: React.FC<UserCardsListProps> = ({
  loadUsers,
  initialLimit = 6,
  sortOptions,
  onUserClick,
  onLikeClick,
  listId = 'default',
  title,
  showExpandButton = true,
  expandButtonText = 'Смотреть ещё',
  className = '',
  scrollClassName = '',
  gridClassName = '',
}) => {
  const [users, setUsers] = useState<User[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const scrollTriggerRef = useRef<HTMLDivElement>(null);

  const formatUserForCard = useCallback((user: User) => {
    const userAny = user as any;

    return {
      id: user.id,
      name: user.name,
      avatar: user.avatar,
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

  useEffect(() => {
    const loadInitialData = async () => {
      await fetchUsers(1, initialLimit, true);
      setPage(2);
    };

    loadInitialData();
  }, []);

  const loadMore = useCallback(async () => {
    if (!isLoading && hasMore && isExpanded) {
      await fetchUsers(page, 12);
      setPage(prev => prev + 1);
    }
  }, [page, isLoading, hasMore, isExpanded, fetchUsers]);

  useInfiniteScroll({
    target: scrollTriggerRef,
    onLoadMore: loadMore,
    hasMore: hasMore && isExpanded,
    enabled: isExpanded,
    isLoading,
    rootMargin: '100px',
  });

  const handleLikeClick = useCallback(
    (userId: number) => {
      onLikeClick?.(userId);
    },
    [onLikeClick]
  );

  const handleExpandClick = useCallback(() => {
    const newExpandedState = !isExpanded;
    setIsExpanded(newExpandedState);
    
    // Если раскрываем и есть еще данные для загрузки
    if (newExpandedState && hasMore && users.length <= initialLimit) {
      loadMore();
    }
  }, [isExpanded, hasMore, users.length, initialLimit, loadMore]);

  // Пользователи для отображения
  const usersToShow = isExpanded ? users : users.slice(0, initialLimit);

  // Отладка
  console.log('users.length:', users.length);
  console.log('initialLimit:', initialLimit);
  console.log('showExpandButton:', showExpandButton);
  console.log('should show button:', showExpandButton && users.length > initialLimit);

  if (isInitialLoading) {
    return (
      <div className={`${styles.container} ${className}`}>
        {title && (
          <div className={styles.header}>
            <Heading level={2} className={styles.title}>{title}</Heading>
          </div>
        )}
        <div className={styles.loading}>
          <p>Загрузка...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`${styles.container} ${className}`}>
        {title && (
          <div className={styles.header}>
            <Heading level={2} className={styles.title}>{title}</Heading>
          </div>
        )}
        <div className={styles.error}>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className={`${styles.container} ${className}`}>
        {title && (
          <div className={styles.header}>
            <Heading level={2} className={styles.title}>{title}</Heading>
          </div>
        )}
        <div className={styles.empty}>
          <p>Пользователи не найдены</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.container} ${className}`}>
      <div className={styles.header}>
        {title && <Heading level={2} className={styles.title}>{title}</Heading>}
        
        {showExpandButton && users.length >= initialLimit && (
          <div className={styles.buttonContainer}>
            <ButtonUI
              onClick={handleExpandClick}
              className={styles.expandButton}
              icon={<Icon name="chevron-right" size={16} />}
              iconPosition="right"
              label={isExpanded ? 'Скрыть' : expandButtonText}
            />
          </div>
        )}
      </div>

      <ScrollContainerUI
        variant="scrollsite"
        className={`${styles.scrollContainer} ${scrollClassName}`.trim()}
      >
        <div className={`${styles.grid} ${gridClassName}`.trim()}>
          {usersToShow.map((user, index) => {
            const formattedUser = formatUserForCard(user);
            const userAny = user as any;

            return (
              <div key={`${listId}-${user.id}-${index}`} className={styles.cardWrapper}>
                <UserCard
                  user={formattedUser}
                  learnSkills={userAny.learnSkills || []}
                  teachSkills={userAny.teachSkills || []}
                  isLiked={formattedUser.isLiked}
                  onLikeClick={() => handleLikeClick(user.id)}
                  onUserClick={() => onUserClick?.(user.id)}
                  maxSkillsToShow={3}
                />
              </div>
            );
          })}
        </div>

        {isExpanded && isLoading && (
          <div className={styles.loadingMore}>
            <p>Загрузка...</p>
          </div>
        )}

        {isExpanded && hasMore && !isLoading && (
          <div ref={scrollTriggerRef} className={styles.scrollTrigger} />
        )}

        {isExpanded && !hasMore && users.length > 0 && (
          <div className={styles.endMessage}>
            <p>Вы просмотрели всех пользователей</p>
          </div>
        )}
      </ScrollContainerUI>
    </div>
  );
};