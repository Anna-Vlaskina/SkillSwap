export interface IAccordionUI {
  // компонент принимает JSX
  children?: React.ReactNode | '';
  // текст для заголовка аккордеона
  labelText: string;
  // уникальный идентификатор аккордеона
  id: string;
  value?: string;
  onValueChange?: (val: string | undefined) => void;
  icon?: React.ReactNode;
}