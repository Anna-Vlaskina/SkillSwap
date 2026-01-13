import { ISelectedFilter } from '@/widgets/FiltersPanel/types';

type Skill = {
  id: number;
  name: string;
  description: string;
};

type Subcategory = {
  id: number;
  name: string;
};

interface IUser {
  id: number;
  avatarUrl: string;
  name: string;
  location: string;
  age: string;
  gender: 'Мужской' | 'Женский';
  skillCanTeach: Skill;
  images: string[];
  subcategoriesWantToLearn: Subcategory[];
}

export interface IApplyFilters {
  users: Array<IUser>;
  selectFilter: ISelectedFilter;
}
