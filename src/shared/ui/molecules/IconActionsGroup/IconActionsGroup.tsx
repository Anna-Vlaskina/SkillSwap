// Ипорты
import React from 'react';
import { LikeButton } from '../../likeButton';
import { IconActionsGroupProps } from './IconActionsGroup.type';
import { Icon } from '../../icon';
import styles from './IconActionsGroup.module.css';

export const IconActionsGroupUI: React.FC<IconActionsGroupProps> = ({
  className = '',
  liked,
  onToggle,
}) => {
  return (
    <div className={`${styles.groupIcon} ${className}`}>
      {/*Кнопка лайка*/}
      <LikeButton className={styles.likeButton} liked={liked} onToggle={onToggle} />
      {/*Поделиться*/}
      <button className={styles.share_button} type="button">
        <Icon name="share" />
      </button>
      {/*Подробнее*/}
      <button className={styles.moreSquare_button} type="button">
        <Icon name="more-square" />
      </button>
    </div>
  );
};
