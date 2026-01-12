import { IListItem } from '../types';
import {
  creativityAndArt,
  businessAndCareer,
  foreignLanguages,
  educationAndDevelopment,
  HealthAndLifestyle,
  HomeAndComfort,
} from './mock-items';

export interface IAccordionArray {
  labelText: string;
  labelId: string;
  items: IListItem[];
}

export const accordionArray: IAccordionArray[] = [
  {
    labelText: 'Творчество и искусство',
    labelId: 'artAndCreativity',
    items: creativityAndArt,
  },
  {
    labelText: 'Бизнес и карьера',
    labelId: 'businessAndCareer',
    items: businessAndCareer,
  },
  {
    labelText: 'Иностранные языки',
    labelId: 'foreignLanguages',
    items: foreignLanguages,
  },
  {
    labelText: 'Образование и развитие',
    labelId: 'educationAndDevelopment',
    items: educationAndDevelopment,
  },
  {
    labelText: 'Здоровье и лайфстайл',
    labelId: 'healthAndLifestyle',
    items: HealthAndLifestyle,
  },
  {
    labelText: 'Дом и комфорт',
    labelId: 'homeAndComfort',
    items: HomeAndComfort,
  },
];
