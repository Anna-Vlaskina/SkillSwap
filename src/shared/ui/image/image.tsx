import React from 'react';
import { ImageProps } from './types';
import styles from './image.module.css'
import defaultFallback from 'src/shared/assets/images/error-404.png'

export const Image: React.FC<ImageProps> = ({
    src,
    alt,
    width,
    height,
    borderRadius,
    objectFit = 'cover',
    aspectRatio,
    loading = 'lazy',
    fallbackSrc = defaultFallback,
    showSkeleton = false, 
    caption,
    onClick,
    onLoad,
    onError,
    className = '',
    style,
    'data-testid': testId,
}) => {
    const imgRef = React.useRef<HTMLImageElement>(null);

    const handleError = (e: React.SyntheticEvent<HTMLImageElement>) => {
        const img = e.currentTarget;
        
        if (fallbackSrc && img.src !== fallbackSrc) {
            img.src = fallbackSrc;
        }
        
        onError?.();
    };

    // Вычисляем стили для wrapper
    const wrapperStyle: React.CSSProperties = {
        width: width,
        height: height,
        borderRadius: borderRadius,
        ...style,
    };

    // Стили для изображения
    const imgStyle: React.CSSProperties = {
        objectFit: objectFit,
        width: aspectRatio ? '100%' : width,
        height: aspectRatio ? '100%' : height,
    };

    // Если задано соотношение сторон, создаем специальный контейнер
    const renderImage = () => {
        const imageElement = (
            <img
                ref={imgRef}
                src={src}
                alt={alt}
                loading={loading}
                className={`${styles.image} ${styles.imageLoaded}`}
                style={imgStyle}
                onLoad={onLoad}
                onError={handleError}
                onClick={onClick}
                role={onClick ? 'button' : 'img'}
                tabIndex={onClick ? 0 : undefined}
                aria-label={alt}
                aria-describedby={caption ? `caption-${testId || 'image'}` : undefined}
                data-testid={testId}
            />
        );

        // Если задано соотношение сторон
        if (aspectRatio) {
            const [widthRatio, heightRatio] = aspectRatio.split('/').map(Number);
            const paddingBottom = `${(heightRatio / widthRatio) * 100}%`;

            return (
                <div
                    className={styles.aspectRatioContainer}
                    style={{ paddingBottom }}
                >
                    {imageElement}
                </div>
            );
        }

        return imageElement;
    };

    return (
        <figure className={className} style={{ margin: 0 }}>
            <div
                className={`${styles.imageWrapper} ${onClick ? styles.clickable : ''}`}
                style={wrapperStyle}
            >
                {showSkeleton && (
                    <div className={styles.skeleton} aria-hidden="true" />
                )}
                
                {renderImage()}
            </div>
            
            {caption && (
                <figcaption
                    id={`caption-${testId || 'image'}`}
                    className={styles.caption}
                >
                    {caption}
                </figcaption>
            )}
        </figure>
    );
};

export default Image;