import React, { useEffect, useMemo, useState } from 'react';
import { IconProps, ICON_SIZES } from './types';


const IconFallback = ({ size = 24}: {size?: number}) => (
    <div 
    style={{
        width: size,
        height: size,
        backgroundColor: '#cccccc',
        color: '#666666'
    }}
    >?</div>
);

export const Icon: React.FC<IconProps> = ({
    name,
    size = 24,
    color = 'currentColor',
    className = '',
    style, 
    ...props
}) => {
    const [IconComponent, setIconComponents] = useState<React.FC<React.SVGProps<SVGSVGElement>> | null>(null);
    const [error, setError] = useState<boolean>(false);


    const calculatedSize = useMemo(() => {
        if (typeof size === 'string') {
            return ICON_SIZES[size] || 24;
        }
        return size;
    }, [size]);

    useEffect(() => {
        let isMounted = true;

        const loadIcon = async () => {
            try {
                const iconModule = await import(`@/assets/icons/${name}.svg?react`);
                if (isMounted) {
                    setIconComponents(() => iconModule.default);
                    setError(false);
                }
            }
            catch (err) {
                console.error(`Ошибка загрузки иконки "${name}"`, err);
                if (isMounted) {
                    setError(true);
                    setIconComponents(null);
                }
            }
        };
        loadIcon();
        return () => {
            isMounted = false;
        }
    }, [name]);

    if (error || !IconComponent) {
        return <IconFallback size={calculatedSize} />
    }

    const iconStyle = {
        width: calculatedSize,
        height: calculatedSize,
        color: color,
        ...style,
    }

    return (
        <div className={className} style={iconStyle}>
            <IconComponent 
            width={calculatedSize}
            height={calculatedSize}
            {...props}
            />
        </div>
    )
}

export default Icon;