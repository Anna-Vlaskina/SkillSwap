export type TagColor = 
  | 'business'
  | 'art'
  | 'languages'
  | 'education'
  | 'home'
  | 'health'
  | 'another';

export interface TagProps {
  /** Текст навыка */
  label: string;
  /** Цвет/вариант тега, соответствующий навыку */
  color?: TagColor | string;
}