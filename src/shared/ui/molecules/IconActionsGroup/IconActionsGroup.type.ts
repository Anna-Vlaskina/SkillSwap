export interface IconActionsGroupProps {
  // класс для кастомизации(опционально)
  className?: string;
  // Пропсы для кнопки лайка
  liked: boolean;
  onToggle: () => void;
}
