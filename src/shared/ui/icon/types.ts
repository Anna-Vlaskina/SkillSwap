import { SVGProps } from 'react';

export type IconSize = number | 'sm' | 'md' | 'lg' | 'xl';

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'size'> {
    name: string;
    size?: IconSize;
    color?: string;
    className?: string;
    onClick?: () => void;
}

export const ICON_SIZES: Record<string, number> = {
    sm: 16,
    md: 24,
    lg: 32,
    xl: 48,
} as const;