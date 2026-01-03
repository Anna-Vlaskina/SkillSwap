export interface HeadingProps {
  /** Уровень заголовка (1-6) */
  level: 1 | 2 | 3 | 4 | 5 | 6;
  
  /** Текст заголовка */
  children: React.ReactNode;
  
  /** Выравнивание текста */
  align?: 'left' | 'center' | 'right';
  
  /** Цвет текста (CSS значение или имя переменной) */
  color?: string;
  
  /** Обрезать текст при переполнении */
  truncate?: boolean;
  
  /** Дополнительные классы */
  className?: string;
  
  /** ID для anchor ссылок */
  id?: string;

  fontWeight?: 'normal' | 'medium' |'semibold' | 'bold';

  'aria-label'?: string;

  role?: string;

  onClick?:() => void;
}