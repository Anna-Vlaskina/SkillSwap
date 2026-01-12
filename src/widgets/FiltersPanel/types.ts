import { TLearnRadio, TGenderRadio } from '@/features/filters/hooks/useFilters/types';

export interface ISelectedFilter {
  city: string[];
  skills: string[];
  learnValue: TLearnRadio;
  genderValue: TGenderRadio;
}

export interface IFilterUI {
  filter?: ISelectedFilter;
  onLearnChange?: (value: TLearnRadio) => void;
  onGenderChange?: (value: TGenderRadio) => void;
  onSkillsChange?: (label: string, checked: boolean) => void;
  onCityChange?: (label: string, checked: boolean) => void;
  showAllCategories?: boolean;
  toogleShowAll?: () => void;
  showAllCities?: boolean;
  toggleShowAllCities?: () => void;
  counter: number;
  resetFilters?: () => void;
}
