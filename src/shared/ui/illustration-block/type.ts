export interface IllustrationBlockProps {
  image: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  };
  title: string;
  description: string;
  align?: 'left' | 'right' | 'center';
  spacing?: 'normal' | 'compact';
  className?: string;
}