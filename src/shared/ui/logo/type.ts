export interface LogoProps {
  href?: string;
  className?: string;
  size?: 's' | 'm' | 'l';
  showText?: boolean;
  text: string;
  onClick?: () => void;
}