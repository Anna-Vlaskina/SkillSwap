export interface LikeButtonProps {
  /** Состояние лайка (true - лайкнуто, false - не лайкнуто) */
  liked: boolean;
  /** Обработчик переключения состояния */
  onToggle: () => void;
  /** Размер кнопки */
  size?: 'sm';
  /** Дополнительные CSS классы */
  className?: string;
  /** Кастомная метка для accessibility */
  ariaLabel?: string;
  /** Заблокирована ли кнопка */
  disabled?: boolean;
  /** Показывать счетчик лайков */
  showCount?: boolean;
  /** Количество лайков */
  count?: number;
}

// Для обратной совместимости
export type LikeProps = Omit<LikeButtonProps, 'liked' | 'onToggle'> & {
  isLiked?: boolean;
  onClick?: () => void;
};