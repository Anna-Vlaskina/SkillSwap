import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeaderUnauthFiltered, HeaderUnauth } from "@/widgets/Layout/Header";
import { Footer } from "@/widgets/Layout/Footer";
import Filter from "@/features/filters";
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

export const SkillsFeedPage = () => {
  const [isFiltersApplied, setIsFiltersApplied] = useState(false)
  const navigate = useNavigate();

  const handleLogoClick = () => navigate('/');
  const handleLogin = () => navigate('/login');
  const handleRegister = () => navigate('/registration');

  return (
    <div className={styles.page}>
      {isFiltersApplied ? (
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
          <Filter onActiveChange={setIsFiltersApplied} />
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
}
