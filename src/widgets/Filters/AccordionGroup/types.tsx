export interface IAccordionItem {
  // текст для элемента аккордеона
  label: string;
  // уникальное значение элемента аккордеона
  value: string;
}

export interface IAccordionArray {
  // текст для заголовка аккордеона
  labelText: string;
  // уникальный идентификатор аккордеона
  labelId: string;
  // массив элементов аккордеона
  items: IAccordionItem[];
}

export interface IAccordionGroupUI {
  // массив аккордеонов
  array: Array<IAccordionArray>
  // иконки
  iconAccordion?: React.ReactNode;
  iconCheckBoxAccordion?: React.ReactNode;
  iconCheckBoxItemAccordion?: React.ReactNode;
  onSkillsChange?: (value: string, checked: boolean) => void
  showAll?: boolean;
  skills: string[];
}