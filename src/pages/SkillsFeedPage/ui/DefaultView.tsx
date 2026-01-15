import { UserCardsList } from "@/widgets/user-cards-list";
import { Heading } from "@/shared/ui/heading";
import styles from "./SkillsFeedPage.module.css"
import type { LoadUsers } from "../lib/mockLoadUsers";

type DefaultViewProps = {
  popularUsers: LoadUsers;
  newUsers: LoadUsers;
  recommendedUsers: LoadUsers;
}

export const DefaultView = ({ popularUsers, newUsers, recommendedUsers }: DefaultViewProps) => {
  return (
    <div className={styles.sections}>
      <section className={styles.section}>
        <Heading level={2}>Популярное</Heading>

        <UserCardsList
          loadUsers={popularUsers}
          listId="popular"
          initialLimit={6}
          showShowAllButton
          className={styles.cardsList}
          scrollClassName={styles.cardsScroll}
          gridClassName={styles.cardsGrid}
        />
      </section>
      
      <section className={styles.section}>
        <Heading level={2}>Новое</Heading>

        <UserCardsList
          loadUsers={newUsers}
          listId="new"
          initialLimit={6}
          showShowAllButton
          className={styles.cardsList}
          scrollClassName={styles.cardsScroll}
          gridClassName={styles.cardsGrid}
        />
      </section>

      <section className={styles.section}>
        <Heading level={2}>Рекомендуем</Heading>

        <UserCardsList
          loadUsers={recommendedUsers}
          listId="recommended"
          initialLimit={6}
          showShowAllButton
          className={styles.cardsList}
          scrollClassName={styles.cardsScroll}
          gridClassName={styles.cardsGrid}
        />
      </section>
    </div>
  )
}
