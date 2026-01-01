export interface TextProps {
  /** Семантический HTML тег */
  as?: 'p' | 'span' | 'div';
  
  /** Стилистический вариант текста */
  variant?: 'lead' | 'body' | 'small' | 'caption';
  
  /** Текст */
  children: React.ReactNode;
  
  /** Цвет текста */
  color?: string;
  
  /** Выравнивание */
  align?: 'left' | 'center' | 'right' | 'justify';
  
  /** Обрезать текст при переполнении */
  truncate?: boolean;
  
  /** Максимальное количество строк (многоточие) */
  maxLines?: number;
  
  /** Насыщенность шрифта */
  weight?: 'normal' | 'medium' | 'bold';
  
  /** Дополнительные классы */
  className?: string;

  'aria-label'?: string;

  onClick?:() => void;
}