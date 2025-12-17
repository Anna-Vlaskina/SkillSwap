export interface ICheckBoxItemUI {
  // Уникальный идентификатор чекбокса
  id: string;
  // Иконка, отображаемая внутри чекбокса при его отметке
  icon?: React.ReactNode;
  // Отмечен ли чекбокс
  checked?: boolean;
  // Колбек при изменении состояния чекбокса
  onChange?: (checked: boolean) => void;
}