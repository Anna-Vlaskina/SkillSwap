import { IconName } from '../../icon';

export type UserActionId =
  | 'requests'      // Заявки
  | 'exchanges'     // Мои обмены
  | 'favorites'     // Избранное
  | 'skills'        // Мои навыки
  | 'profile';      // Личные данные

export interface UserActionItem {
  id: UserActionId;
  label: string;
  icon: IconName;
}

export interface UserActionsListProps {
  activeId?: UserActionId;
  onSelect?: (id: UserActionId) => void;
}