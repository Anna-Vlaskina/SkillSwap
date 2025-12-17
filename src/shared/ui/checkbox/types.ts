export interface ICheckBoxItemUI {
  // id связывает input и label
  id: string;
  // Опциональная иконка для состояния "отмечено"
  icon?: React.ReactNode;
  // Отмечен ли чекбокс
  checked?: boolean;
  // Колбек при изменении состояния чекбокса
  onChange?: (checked: boolean) => void;
}