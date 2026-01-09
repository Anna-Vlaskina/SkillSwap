export interface UserCardProps {
  // Данные пользователя
  user: {
    id: number;
    name: string;
    avatarUrl: string;
    title?: string;
    rating?: number;
    reviewsCount?: number;
    age: number;
    location: string;
    isLiked: boolean;
  };

  // Навыки
  learnSkills: Array<{
    id: string;
    name: string;
  }>;

  teachSkills: Array<{
    id: string;
    name: string;
  }>;

  // Состояния
  isLiked?: boolean;

  // Колбеки
  onLikeClick?: () => void;
  onDetailsClick?: () => void;
  onUserClick?: () => void;

  // Ограничения
  maxSkillsToShow?: number;

  // Технические
  className?: string;
  'data-testid'?: string;
}
