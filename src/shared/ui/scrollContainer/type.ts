import { ReactNode} from 'react';

export interface IScrollContainerUI {
 children: ReactNode;
// scrollmenu - Скролл для менюшек
// scrollsite - Основной скрол при прокрутке сайта \\
 variant: 'scrollmenu' | 'scrollsite';
 height?: string | number;
 maxHeight?: string | number;
 minHeight?: string | number;
 alwaysShowScrollbar?: boolean;
 scrollbarWidth?: number;
 className?: string;
}