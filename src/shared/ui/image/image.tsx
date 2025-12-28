import React, { useState, useRef, useEffect} from 'react';
import { ImageProps } from './types';
import styles from './image.module.css'
import defaultFallback from '../../assets/images/error-404.png'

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
    showSkeleton = true,
    caption,
    onClick,
    onLoad,
    onError,
    className = '',
    style,
    'data-testid': testId,
}) => {
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);
    const [currentSrc, setCurrentSrc] = useState(src);
    const imgRef = useRef<HTMLImageElement>(null);

    useEffect(() => {
        if (currentSrc !== src) {
        setIsLoading(true);
        setHasError(false);
        setCurrentSrc(src);
        }
    }, [src, currentSrc]);

    const handleLoad = () => {
        setIsLoading(false);
        onLoad?.();
    };

    const handleError = (e: React.SyntheticEvent<HTMLImageElement>) => {
        const img = e.currentTarget;
        
        // Если есть fallbackSrc и мы еще не пытались его загрузить
        if (fallbackSrc && img.src !== fallbackSrc) {
          img.src = fallbackSrc;
          setIsLoading(true);
          return; // Прерываем обработку ошибки для повторной попытки
        }
        
        // Если fallback тоже не загрузился или его нет
        setIsLoading(false);
        setHasError(true);
        console.error(`Не удалось загрузить изображение: ${src}`);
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
        src={currentSrc}
        alt={alt}
        loading={loading}
        className={`${styles.image} ${
          isLoading ? styles.imageLoading : styles.imageLoaded
        }`}
        style={imgStyle}
        onLoad={handleLoad}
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
console.log(defaultFallback)
  return (
    <figure className={className} style={{ margin: 0 }}>
      <div
        className={`${styles.imageWrapper} ${onClick ? styles.clickable : ''}`}
        style={wrapperStyle}
      >
        {isLoading && showSkeleton && (
          <div className={styles.skeleton} aria-hidden="true" />
        )}
        
        {hasError && fallbackSrc ? (
          <div role="alert" aria-live="polite">
            {renderImage()}
          </div>
        ) : (
          renderImage()
        )}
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



