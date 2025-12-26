import React, { useState, useRef, useEffect} from 'react';
import { ImageProps } from './types';
import styles from './image.module.css'

export const Image: React.FC<ImageProps> = ({
    src,
    alt,
    width,
    height,
    borderRadius,
    objectFit = 'cover',
    aspectRatio,
    loading = 'lazy',
    fallbackSrc = '../../shared/assets/images/error-404.png',
    showSkeleton = true,
    caption,
    onClick,
    onLoad,
    onError,
    className = '',
    style,
    'data-testid': testId,
}) => {
    const [isLoading, setIsLoading] = useState(false);
    const [hasError, setHasError] = useState(false);
    const [currentSrc, setCurrentSrc] = useState(src);
    const imgRef = useRef<HTMLImageElement>(null);

    useEffect(() => {
        setIsLoading(true);
        setHasError(false);
        setCurrentSrc(src);
    }, [src]);

    const handleLoad = () => {
        setIsLoading(false);
        onLoad?.();
    };

    const handleError = () => {
        setIsLoading(false);
        setHasError(true);

        if (fallbackSrc && fallbackSrc !== currentSrc) {
        setCurrentSrc(fallbackSrc);
        }
        console.error(`Не удалось загрузить изображение ${src}`);
        onError?.();
    }

    



}