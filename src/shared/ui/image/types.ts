export interface ImageProps {
    // Обязательные пропсы
    src: string;
    alt: string;
    
    // Размеры
    width?: number | string;
    height?: number | string;
    
    // Стилизация
    borderRadius?: string | number;
    objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
    
    // Соотношение сторон (например "16/9", "1/1", "4/3")
    aspectRatio?: string;
    
    // Загрузка и ошибки
    loading?: 'lazy' | 'eager';
    fallbackSrc?: string;
    showSkeleton?: boolean;
    
    // Подпись
    caption?: string;
    
    // События
    onClick?: () => void;
    onLoad?: () => void;
    onError?: () => void;
    
    // Дополнительно
    className?: string;
    style?: React.CSSProperties;
    'data-testid'?: string;
  }