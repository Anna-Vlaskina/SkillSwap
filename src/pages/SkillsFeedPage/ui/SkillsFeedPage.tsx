import { useState } from "react";
import { HeaderUnauthFiltered, HeaderUnauth } from "@/widgets/Layout/Header";
import { Footer } from "@/widgets/Layout/Footer";
import Filter from "@/features/filters";
import { DefaultView } from './DefaultView'
import { FilteredView } from './FilteredView'
import {
  loadPopularUsers,
  loadNewUsers,
  loadRecommendedUsers,
  loadFilteredUsers,
  FILTERED_TOTAL,
} from '../lib/mockLoadUsers';
import styles from './SkillsFeedPage.module.css'

export const SkillsFeedPage = () => {
  const [isFiltersApplied, setIsFiltersApplied] = useState(false)

  return (
    <div className={styles.page}>
      { isFiltersApplied ? <HeaderUnauthFiltered/> : <HeaderUnauth/>}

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
  )
}
