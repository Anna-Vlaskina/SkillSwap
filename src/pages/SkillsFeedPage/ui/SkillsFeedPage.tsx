import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeaderAuth, HeaderUnauthFiltered, HeaderUnauth } from '@/widgets/Layout/Header';
import { Footer } from '@/widgets/Layout/Footer';
import Filter from '@/features/filters';
import { useAuth } from '@/features/auth';
import { DefaultView } from './DefaultView';
import { FilteredView } from './FilteredView';
import {
  loadPopularUsers,
  loadNewUsers,
  loadRecommendedUsers,
  loadFilteredUsers,
  FILTERED_TOTAL,
} from '../lib/mockLoadUsers';
import styles from './SkillsFeedPage.module.css';
import { useFilters } from '@/features/filters/hooks/useFilters';
import { User } from '@/entities/User/model';

export const SkillsFeedPage = () => {
  const [isFiltersApplied, setIsFiltersApplied] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  const handleLogoClick = () => navigate('/');
  const handleLogin = () => navigate('/login');
  const handleRegister = () => navigate('/registration');
  const handleProfile = () => navigate('/profile');
  const handleLikes = () => navigate('/favorites');

  const {
    selectFilter,
    handleSelectLearn,
    handleSelectGender,
    handleSelectSkills,
    handleSelectCity,
    countSelectedFilters,
    resetFilters,
    filteredUsers,
  } = useFilters(users);

  useEffect(() => {
    loadFilteredUsers({ page: 1, limit: 40 }).then(setUsers);
  }, [filteredUsers]);

  return (
    <div className={styles.page}>
      {isAuthenticated && user?.id ? (
        <HeaderAuth
          userId={user.id}
          onLogoClick={handleLogoClick}
          onProfile={handleProfile}
          onLikes={handleLikes}
        />
      ) : isFiltersApplied ? (
        <HeaderUnauthFiltered
          onLogoClick={handleLogoClick}
          onLogin={handleLogin}
          onRegister={handleRegister}
        />
      ) : (
        <HeaderUnauth
          onLogoClick={handleLogoClick}
          onLogin={handleLogin}
          onRegister={handleRegister}
        />
      )}

      <main className={styles.main}>
        <aside className={styles.filtersColumn}>
          <Filter
            filter={selectFilter}
            onCityChange={handleSelectCity}
            onGenderChange={handleSelectGender}
            onLearnChange={handleSelectLearn}
            countSelectedFilters={countSelectedFilters}
            onActiveChange={setIsFiltersApplied}
            onSkillsChange={handleSelectSkills}
            resetFilters={resetFilters}
          />
        </aside>
        <div className={styles.content}>
          {isFiltersApplied ? (
            <FilteredView loadUsers={loadFilteredUsers} total={FILTERED_TOTAL} />
          ) : (
            <DefaultView
              popularUsers={loadPopularUsers}
              newUsers={loadNewUsers}
              recommendedUsers={loadRecommendedUsers}
            />
          )}
        </div>
      </main>

      <div className={styles.footer}>
        <Footer />
      </div>
    </div>
  );
};
