import React, { useMemo } from 'react';
import { IconProps, ICON_SIZES } from './types';
import { iconComponents, IconName } from './index';

const IconFallback = ({ size = 24}: {size?: number}) => (
    <div 
    style={{
        width: size,
        height: size,
        backgroundColor: '#cccccc',
        color: '#666666',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '4px',
    }}
    >?</div>
);

export const Icon: React.FC<IconProps> = ({
    name,
    size = 24,
    color = 'currentColor',
    className = '',
    style,
    onClick, 
    ...props
}) => {
    const calculatedSize = useMemo(() => {
        if (typeof size === 'string') {
            return ICON_SIZES[size] || 24;
        }
        return size;
    }, [size]);

    const IconComponent = iconComponents[name as IconName];

    if (!IconComponent) {
        console.log(`Иконка "${name}" не найдена`);
        return <IconFallback size={calculatedSize} />
    }

    const iconStyle = {
        width: calculatedSize,
        height: calculatedSize,
        color: color,
        ...style,
    }

    return (
        <IconComponent 
            className={className}
            style={iconStyle}
            width={calculatedSize}
            height={calculatedSize}
            onClick={onClick}
            {...props}
        />
    );
};

export default Icon;