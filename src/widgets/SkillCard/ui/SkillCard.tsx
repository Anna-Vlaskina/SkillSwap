import React from 'react';
import styles from '../SkillCard.module.css';
import { SkillCardProps } from '../SkillCard.type';

import { IconActionsGroupUI } from '../../../shared/ui/molecules/IconActionsGroup/index';
import { SkillDescription } from '../../../shared/ui/molecules/SkillDescription/index';
import { OfferExchangeButtonUI } from '../../../shared/ui/molecules/OfferExchangeButton/index';
import { PhotoSlider } from '../../../shared/ui/molecules/PhotoSlider/index';
import { UserInfo } from '../../../shared/ui/userInfo/index';
import { SkillGroup } from '../../../shared/ui/skillGroup/index';
import { CardDescription } from '../../../shared/ui/cardDescription/index';

export const SkillCardUI: React.FC<SkillCardProps> = ({ skill, user, className }) => {
  return (
    <article className={`${styles.mainContainer} ${className || ''}`}>
      {/* --- ЛЕВАЯ ЧАСТЬ (Автор и его интересы) --- */}
      <aside className={styles.userContainer}>
        <UserInfo
          user={{
            name: user.name,
            avatar: user.avatarUrl || '',
            age: 34,
            location: 'Санкт-Петербург',
          }}
        />

        <CardDescription className={styles.userDescription} description={user.description} />

        <div className={styles.skillSection}>
          <h3 className={styles.sectionTitle}>Может научить</h3>
          {/* Плашка "Игра на барабанах" */}
          <SkillGroup skills={user.skills} title="" />
        </div>

        <div className={styles.skillSection}>
          <h3 className={styles.sectionTitle}>Хочет научиться</h3>
          {/* Плашки как на макете */}
          <SkillGroup skills={['Тайм менеджмент', 'Медитация']} title="" />
        </div>
      </aside>

      {/* --- ПРАВАЯ ЧАСТЬ (Детали конкретного навыка) --- */}
      <main className={styles.skillsContainer}>
        <div className={styles.contentRow}>
          {/* Левый столбец: Описание и кнопка */}
          <div className={styles.infoCol}>
            <SkillDescription
              className={styles.descriptionSkill}
              title={skill.title}
              categories={skill.categories.join(' / ')}
              description={skill.description}
            />

            {/* Кнопка "Предложить обмен" или "Обмен предложен" */}
            <OfferExchangeButtonUI className={styles.button} />
          </div>

          {/* Правый столбец: Иконки действий и Фотогалерея */}
          <div className={styles.PhotoContaoner}>
            <div className={styles.actionsWrapper}>
              <IconActionsGroupUI liked={false} onToggle={() => {}} />
            </div>

            <PhotoSlider images={skill.images} />
          </div>
        </div>
      </main>
    </article>
  );
};
