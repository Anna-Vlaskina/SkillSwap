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

        <UserCardsList
          loadUsers={popularUsers}
          listId="popular"
          title="Популярное"
          initialLimit={3}
          showExpandButton={true}
          className={styles.cardsList}
          scrollClassName={styles.cardsScroll}
          gridClassName={styles.cardsGrid}
        />
      </section>
      
      <section className={styles.section}>

        <UserCardsList
          loadUsers={newUsers}
          listId="new"
          initialLimit={3}
          showExpandButton={true}
          title="Новое"
          className={styles.cardsList}
          scrollClassName={styles.cardsScroll}
          gridClassName={styles.cardsGrid}
        />
      </section>

      <section className={styles.section}>

        <UserCardsList
          loadUsers={recommendedUsers}
          listId="recommended"
          initialLimit={9}
          showExpandButton={true}
          title="Рекомендуем"
          showShowAllButton
          className={styles.cardsList}
          scrollClassName={styles.cardsScroll}
          gridClassName={styles.cardsGrid}
        />
      </section>
    </div>
  )
}
