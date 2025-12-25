import { AccordionGroupUI } from '../accordion/Accordion-groupUI';
import { CheckBoxComponentUI } from '../checkbox/CheckBoxComponentUI';
import RadioComponentUI from '../radio/radioComponentUI';
import styles from './filter.module.css';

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

export const RadioArray = [
  {
    title: 'Все',
    value: 'all',
    name: 'filterMode',
  },
  {
    title: 'Хочу научиться',
    value: 'learn',
    name: 'filterMode',
  },
  {
    title: 'Могу научиться',
    value: 'teach',
    name: 'filterMode',
  },
];

export type typeArray = typeof RadioArray;

export interface ICheckBoxItem {
  label: string;
  value: string;
}

export const accordionItemArray: ICheckBoxItem[] = [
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
export const accordionItemArray1: ICheckBoxItem[] = [
  {
    label: 'Рисование и иллюстрация',
    value: 'drawingAndIllustration1',
  },
  {
    label: 'Видеомонтаж',
    value: 'videoEditing1',
  },
  {
    label: 'Фотография',
    value: 'photography1',
  },
  {
    label: 'Музыка и звук',
    value: 'musicAndSound1',
  },
  {
    label: 'Актёрское мастерство',
    value: 'acting1',
  },
  {
    label: 'Креативное письмо',
    value: 'creativeWriting1',
  },
  {
    label: 'Арт-терапия',
    value: 'artTherapy1',
  },
  {
    label: 'Декор и DIY',
    value: 'decorAndDIY1',
  },
];

export interface IAccordionArray {
  labelText: string;
  labelId: string;
  items: ICheckBoxItem[];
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
];

// export type FilterMode = 'all' | 'learn' | 'teach';
// export type Gender = 'any' | 'male' | 'female';

// export interface FilterState {
//   mode: FilterMode;
//   skills: string[];
//   cities: string[];
//   gender: Gender;
// }

// export interface SkillCategory {
//   labelText: string;
//   labelId: string;
//   items: {
//     label: string;
//     value: string;
//   }[];
// }

// export const skillCategories: SkillCategory[] = [
//   {
//     labelText: 'Творчество и искусство',
//     labelId: 'art',
//     items: [
//       { label: 'Музыка и звук', value: 'music' },
//       { label: 'Фотография', value: 'photo' },
//       { label: 'Видеомонтаж', value: 'video' },
//       // ...
//     ],
//   },
//   {
//     labelText: 'Бизнес и карьера',
//     labelId: 'business',
//     items: [
//       { label: 'Маркетинг', value: 'marketing' },
//       { label: 'Финансы', value: 'finance' },
//     ],
//   },
// ];

const FilterUI = () => {
  return (
    <>
      <h2 className={styles.title}>Filter</h2>
      <div className={styles.container}>
        <RadioComponentUI array={RadioArray} />
        <section className={styles.selectWrapper}>
          <h3 className={styles.subTitle}>Навыки</h3>
          <AccordionGroupUI
            array={accordionArray}
            iconAccordion={iconAccordion}
            iconCheckBoxAccordion={iconCheckBoxAccordion}
            iconCheckBoxItemAccordion={iconCheckBoxItemAccordion}
          />
          <button className={styles.applyButton} type="button">
            <span>Все категории</span>
            <img src="" alt="" />
          </button>
        </section>
        <section>
          <h3 className={styles.subTitle}>Пол автора</h3>
          <RadioComponentUI array={RadioArray} />
        </section>
        <section>
          <h3 className={styles.subTitle}>Город</h3>
          <CheckBoxComponentUI
            array={[
              { label: 'Москва', value: 'Moscow' },
              { label: 'Санкт-Петербург', value: 'SaintPetersburg' },
            ]}
            icon={iconCheckBoxAccordion}
            checkedItems={{}}
            onChange={() => {}}
          />
          <button className={styles.applyButton} type="button">
            <span>Все города</span>
            <img src="" alt="" />
          </button>
        </section>
      </div>
    </>
  );
};

export default FilterUI;
