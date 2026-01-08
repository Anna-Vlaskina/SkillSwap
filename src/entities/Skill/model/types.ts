export interface Skill {
  id: number;
  title: string;
  description: string;
  images: string[];

  // "Могу научить"
  canTeachCategoryId?: number; // ID категории, которой могу научить (опционально)
  canTeachSubcategoryId?: number; // ID подкатегории, которой могу научить (опционально)

  // "Хочу научиться"
  wantToLearnCategoryId?: number; // ID категории, которой хочу научиться (опционально)
  wantToLearnSubcategoryId?: number; // ID подкатегории, которой хочу научиться (опционально)

  authorId: number;
  likesCount: number;
  createdAt: string;
}
