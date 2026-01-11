export interface UserCardProps {
  user: {
    id: number;
    name: string;
    avatar: string;
    title?: string;
    rating?: number;
    reviewsCount?: number;
    age: string | number;
    city: string;
    isLiked: boolean;
    gender?: string;
    email?: string;
    birthDate?: string;
    about?: string;
  };

  learnSkills: Array<{
    id: string;
    name: string;
  }>;

  teachSkills: Array<{
    id: string;
    name: string;
  }>;

  isLiked?: boolean;
  onLikeClick?: () => void;
  onDetailsClick?: () => void;
  onUserClick?: () => void;
  maxSkillsToShow?: number;
  className?: string;
  'data-testid'?: string;
}
