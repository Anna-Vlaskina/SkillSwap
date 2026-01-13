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
    value: 'null',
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
