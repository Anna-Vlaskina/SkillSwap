export interface IRadioItemUI {
  // Опциональный заголовок радио-кнопки 
  title?: string;
  // Значение радио-кнопки 
  value: string;
  // Имя группы радио-кнопок
  name: string;
  // Отмечена ли радио-кнопка
  checked?: boolean;
  // Колбек при изменении состояния радио-кнопки
  onChange?: (setValue: string) => void;
}