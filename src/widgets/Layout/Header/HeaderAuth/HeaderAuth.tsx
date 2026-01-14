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

// Импорты Api
import { userApi } from '@/entities/User/api/UserApi';
import { categoryApi } from '@/entities/Category/api/categoryApi';
import { skillApi } from '@/entities/Skill/api/skillApi';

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
  const [skillsData, setSkillsData] = useState<any>(null);

  // fallback категорий до появления бэка
  const getIconForCategory = (name: string): string => {
    const icons: Record<string, string> = {
      'Бизнес и карьера': 'briefcase',
      'Творчество и искусство': 'palette',
      'Иностранные языки': 'globe',
      'Образование и развитие': 'book',
      'Дом и уют': 'home',
      'Здоровье и лайфстайл': 'heart',
    };
    return icons[name] || 'star';
  };

  // Загрузка навыков и категорий
  useEffect(() => {
    const loadSkills = async () => {
      try {
        // Получаем данные из skillApi и categoryApi
        const [categoriesData, allSkills] = await Promise.all([
          categoryApi.getAllCategoriesData(),
          skillApi.getAll(),
        ]);

        const { categories, subcategories, colorMap } = categoriesData;

        // Обработка данных
        const processedData = categories.map(cat => ({
          id: cat.id,
          title: cat.name,
          icon: getIconForCategory(cat.name),
          backgroundColor: colorMap.get(cat.id) || 'another',
          subcategories: subcategories
            .filter(sub => sub.categoryId === cat.id)
            .map(sub => ({
              id: sub.id,
              title: sub.name,
              count: allSkills.filter(s => s.canTeachSubcategoryId === sub.id).length,
            })),
        }));

        setSkillsData(processedData);
      } catch (err) {
        console.error('Ошибка загрузки категорий:', err);
      }
    };
    loadSkills();
  }, []);

  // Загрузка дреальных данных пользователя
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
                <AllSkillsDropDown skillsData={skillsData} />
              </div>
            )}
          </div>
        </nav>
      </div>

      <div className={styles.center}>
        <SearchInput
          placeholder="Искать навык"
          value={searchValue || ''}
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
              <UserName name={userData?.name || 'Гость'} size="sm" />
              <AvatarUI src={userData?.avatar} size="small" alt={userData?.name} />
            </>
          )}
        </div>
      </div>
    </header>
  );
};
