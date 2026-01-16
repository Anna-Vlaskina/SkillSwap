import type { SyntheticEvent } from 'react';
import clsx from "clsx";
import styles from "./PhotoSlider.module.css"
import type { PhotoSliderImage } from "./PhotoSlider.types";

type ThumbItemProps = {
  image: PhotoSliderImage;
  index: number;
  thumbsLength: number;
  hiddenCount: number;
  activeIndex: number;
  onClick: (index: number) => void;
  fallbackSrc?: string;
};

export function ThumbItem({
  image,
  index,
  thumbsLength,
  hiddenCount,
  activeIndex,
  onClick,
  fallbackSrc,
}: ThumbItemProps) {
  const slideIndex = index + 1;
  const isLastThumb = index === thumbsLength - 1;
  const showOverlay = hiddenCount > 0 && isLastThumb && thumbsLength === 3;
  const isDisabled = showOverlay;

  const handleError = (event: SyntheticEvent<HTMLImageElement>) => {
    const img = event.currentTarget;
    if (!fallbackSrc || img.src === fallbackSrc) {
      img.onerror = null;
      return;
    }
    img.onerror = null;
    img.src = fallbackSrc;
  };

  return (
    <button
      type="button"
      className={clsx(styles.thumbButton, {
        [styles.activeThumb]: activeIndex === slideIndex,
      })}
      onClick={isDisabled ? undefined : () => onClick(slideIndex)}
      disabled={isDisabled}
      aria-label={`Открыть фото ${slideIndex + 1}`}
      >
        <img 
          src={image.src}
          alt={image.alt ?? "Thumbnail"}
          className={styles.thumbImage}
          loading="lazy"
          onError={handleError}
        />

        {showOverlay && (
          <span className={styles.overlay}>+{hiddenCount}</span>
        )}  
      </button>
  )
}
