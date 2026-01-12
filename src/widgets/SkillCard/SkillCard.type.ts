export interface SkillCardProps {
  skill: {
    title: string;
    categories: string[];
    description: string;
    images: {
      id: string;
      src: string;
      alt?: string;
    }[];
  };

  user: {
    name: string;
    avatarUrl?: string;
    description?: string;
    skills: string[];
  };

  className?: string;
}