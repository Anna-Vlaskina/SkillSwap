import { UserCardsList } from '@/widgets/user-cards-list';
import { Heading } from '@/shared/ui/heading';
import styles from './SkillsFeedPage.module.css';
import type { LoadUsers } from '../lib/mockLoadUsers';

type FilteredViewProps = {
  loadUsers: LoadUsers;
  total: number;
};

export const FilteredView = ({ loadUsers, total }: FilteredViewProps) => {
  return (
    <section className={styles.section}>
      <Heading level={2} className={styles.resultsTitle}>
        Подходящие предложения: {total}
      </Heading>

      <UserCardsList
        loadUsers={loadUsers}
        listId="filtered"
        initialLimit={12}
        showShowAllButton={false}
        className={styles.cardsList}
        scrollClassName={styles.cardsScroll}
        gridClassName={styles.cardsGrid}
      />
    </section>
  );
};
