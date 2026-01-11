import { LearnRadio } from '@/features/filters';
import data from '../../../../public/db/skills.json';

// svg

export const iconCheckBoxAccordion = (
  <svg width="9.5" height="1.5" viewBox="0 0 9.5 1.5" xmlns="http://www.w3.org/2000/svg">
    <rect x="0.5" y="0.5" width="8.5" height="0.5" fill="none" stroke="currentColor" />
  </svg>
);

export const iconCheckBoxItemAccordion = (
  <svg width="10" height="7" viewBox="0 0 10 7" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 3.5L3.5 6L9 1" fill="none" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const iconAccordion = (
  <svg viewBox="0 0 16 8" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M8 7.93539C7.35391 7.93539 6.70782 7.68618 6.21863 7.197L0.20075 1.17912C-0.0669166 0.91145 -0.0669166 0.468416 0.20075 0.20075C0.468416 -0.0669166 0.911451 -0.0669166 1.17912 0.20075L7.197 6.21863C7.64003 6.66167 8.35997 6.66167 8.803 6.21863L14.8209 0.20075C15.0885 -0.0669166 15.5316 -0.0669166 15.7992 0.20075C16.0669 0.468416 16.0669 0.91145 15.7992 1.17912L9.78137 7.197C9.29218 7.68618 8.64609 7.93539 8 7.93539Z"
      fill="currentColor"
    />
  </svg>
);

// radioData

export const LearnRadioArray = [
  {
    title: 'Все',
    value: 'all',
    name: 'Learn',
  },
  {
    title: 'Хочу научиться',
    value: 'wantToLearn',
    name: 'Learn',
  },
  {
    title: 'Могу научиться',
    value: 'canTeach',
    name: 'Learn',
  },
];

export const GenderRadioArray: typeRadioArray[] = [
  {
    title: 'Не имеет значения',
    value: 'non',
    name: 'Gender',
  },
  {
    title: 'Мужской',
    value: 'male',
    name: 'Gender',
  },
  {
    title: 'Женский',
    value: 'female',
    name: 'Gender',
  },
];

export type typeRadioArray = (typeof LearnRadioArray)[0];

// accordionData

export interface IListItem {
  label: string;
  value: string;
}

export const accordionItemArray: IListItem[] = [
  {
    label: 'Рисование и иллюстрация',
    value: 'drawingAndIllustration',
  },
  {
    label: 'Видеомонтаж',
    value: 'videoEditing',
  },
  {
    label: 'Фотография',
    value: 'photography',
  },
  {
    label: 'Музыка и звук',
    value: 'musicAndSound',
  },
  {
    label: 'Актёрское мастерство',
    value: 'acting',
  },
  {
    label: 'Креативное письмо',
    value: 'creativeWriting',
  },
  {
    label: 'Арт-терапия',
    value: 'artTherapy',
  },
  {
    label: 'Декор и DIY',
    value: 'decorAndDIY',
  },
];

export const accordionItemArray1: IListItem[] = [
  {
    label: 'Управление командой',
    value: 'managementTeam',
  },
  {
    label: 'Маркетинг и реклама',
    value: 'marketingAndAdvertising',
  },
  {
    label: 'Продажи и переговоры',
    value: 'salesAndNegotiations',
  },
  {
    label: 'Личный бренд',
    value: 'personalBrand',
  },
  {
    label: 'Резюме и собеседовани',
    value: 'resumeAndInterviews',
  },
  {
    label: 'Тайм-менеджмен',
    value: 'timeManagement',
  },
  {
    label: 'Проектное управление',
    value: 'projectManagement',
  },
  {
    label: 'Предпринимательство',
    value: 'entrepreneurship',
  },
];

export const accordionItemArray2: IListItem[] = [
  {
    label: 'Английский язык',
    value: 'englishLanguage',
  },
  {
    label: 'Французский язык',
    value: 'frenchLanguage',
  },
  {
    label: 'Испанский язык',
    value: 'spanishLanguage',
  },
  {
    label: 'Немецкий язык',
    value: 'germanLanguage',
  },
  {
    label: 'Китайский язык',
    value: 'chineseLanguage',
  },
  {
    label: 'Японский язык',
    value: 'japaneseLanguage',
  },
  {
    label: 'Подготовка к экзаменам',
    value: 'preparationForExams',
  },
];

export interface IAccordionArray {
  labelText: string;
  labelId: string;
  items: IListItem[];
}

export const accordionArray: IAccordionArray[] = [
  {
    labelText: 'Творчество и искусство',
    labelId: 'artAndCreativity',
    items: accordionItemArray,
  },
  {
    labelText: 'Бизнес и карьера',
    labelId: 'businessAndCareer',
    items: accordionItemArray1,
  },
  {
    labelText: 'Иностранные языки',
    labelId: 'foreignLanguages',
    items: accordionItemArray2,
  },
];

// cityCheckBox

export const cityArray: IListItem[] = [
  {
    label: 'Москва',
    value: 'moscow',
  },
  {
    label: 'Санкт-Петербург',
    value: 's.-peterburg',
  },
  {
    label: 'Новосибирск',
    value: 'novosibirsk',
  },
  {
    label: 'Екатеринбург',
    value: 'ekaterinburg',
  },
  {
    label: 'Казань',
    value: 'kazan',
  },
];
