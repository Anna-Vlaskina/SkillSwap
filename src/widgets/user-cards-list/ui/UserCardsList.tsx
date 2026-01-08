import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ScrollContainerUI } from '../../../shared/ui/scrollContainer';
import { UserCard } from '../../../widgets/UserCard';
// import { User } from '../../../entities/User/';
import { useInfiniteScroll } from '../../../shared/hooks/useInfiniteScroll'
import { ButtonUI } from '../../../shared/ui/button';
import styles from './UserCardsList.module.css';


interface User {
    id: string;
    name: string;
    avatarUrl: string;
    age: number;
    location: string;
    isLiked: boolean;
    title?: string;
    rating?: number;
    reviewsCount?: number;
    learnSkills?: Array<{ id: string; name: string }>;
    teachSkills?: Array<{ id: string; name: string }>;
  }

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
    onUserClick?: (user: User) => void;
    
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
    const isMountedRef = useRef(true);
    
    // Загрузка пользователей
    const fetchUsers = useCallback(async (
      pageNum: number, 
      limit: number, 
      reset = false
    ) => {
      if (isLoading || !isMountedRef.current) return;
      
      setIsLoading(true);
      setError(null);
      
      try {
        const newUsers = await loadUsers({
          page: pageNum,
          limit,
          sortOptions,
        });
        
        if (!isMountedRef.current) return;
        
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
        if (!isMountedRef.current) return;
        setError('Не удалось загрузить пользователей');
        console.error('Ошибка загрузки пользователей:', err);
      } finally {
        if (isMountedRef.current) {
          setIsLoading(false);
          setIsInitialLoading(false);
        }
      }
    }, [loadUsers, sortOptions, isLoading]);
    
    // Первоначальная загрузка
    useEffect(() => {
      isMountedRef.current = true;
      
      const loadInitialData = async () => {
        await fetchUsers(1, initialLimit, true);
        if (isMountedRef.current) {
          setPage(2);
        }
      };
      
      loadInitialData();
      
      return () => {
        isMountedRef.current = false;
      };
    }, []);
    
    // Обновление при изменении сортировки
    useEffect(() => {
      if (!isInitialLoading) {
        const loadWithNewSort = async () => {
          setIsInitialLoading(true);
          const limit = showAll ? 12 : initialLimit;
          await fetchUsers(1, limit, true);
          setPage(2);
        };
        
        loadWithNewSort();
      }
    }, [sortOptions]);
    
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
    
    // Обработчики кликов
    const handleUserClick = useCallback((user: User) => {
      onUserClick?.(user);
    }, [onUserClick]);
    
    const handleLikeClick = useCallback((userId: number) => {
      onLikeClick?.(userId);
      
      // Локальное обновление
      setUsers(prevUsers => 
        prevUsers.map(user => 
          user.id === userId.toString() 
            ? { ...user, isLiked: !user.isLiked }
            : user
        )
      );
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
            {usersToShow.map((user, index) => (
              <div key={`${listId}-${user.id}-${index}`} className={styles.cardWrapper}>
                <UserCard
                  user={{
                    id: user.id,
                    name: user.name,
                    avatarUrl: user.avatarUrl,
                    age: user.age,
                    location: user.location,
                    isLiked: user.isLiked,
                    title: user.title,
                    rating: user.rating,
                    reviewsCount: user.reviewsCount,
                  }}
                  learnSkills={user.learnSkills || []}
                  teachSkills={user.teachSkills || []}
                  isLiked={user.isLiked}
                  onLikeClick={() => handleLikeClick(Number(user.id))}
                  onUserClick={() => handleUserClick(user)}
                  maxSkillsToShow={3}
                />
              </div>
            ))}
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