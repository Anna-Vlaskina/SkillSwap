import React from 'react';
import { Icon, IconName } from '../../icon';
import { Text } from '../../text';
import { UserActionsListProps, UserActionId, UserActionItem } from './types';
import styles from './UserActionsList.module.css';

const USER_ACTIONS: UserActionItem[] = [
  { id: 'requests', label: 'Заявки', icon: 'request' },
  { id: 'exchanges', label: 'Мои обмены', icon: 'message-text' },
  { id: 'favorites', label: 'Избранное', icon: 'like' },
  { id: 'skills', label: 'Мои навыки', icon: 'idea' },
  { id: 'profile', label: 'Личные данные', icon: 'user' },
];

export const UserActionsList: React.FC<UserActionsListProps> = ({
  activeId,
  onSelect,
}) => {
  const handleClick = (id: UserActionId) => {
    if (onSelect) {
      onSelect(id);
    }
  };

  return (
    <ul className={styles.list}>
      {USER_ACTIONS.map((action) => {
        const isActive = activeId === action.id;
        
        return (
          <li
            key={action.id}
            className={`${styles.item} ${isActive ? styles.active : ''}`}
            onClick={() => handleClick(action.id)}
          >
            <div className={styles.icon}>
              <Icon 
                name={action.icon} 
                size={24}
              />
            </div>
            <div className={styles.label}>
              <Text
                as="span"
                variant="body"
                 weight="normal"
              >
                {action.label}
              </Text>
            </div>
          </li>
        );
      })}
    </ul>
  );
};