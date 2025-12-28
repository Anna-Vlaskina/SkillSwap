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
};

export function ThumbItem({
  image,
  index,
  thumbsLength,
  hiddenCount,
  activeIndex,
  onClick,
}: ThumbItemProps) {
  const slideIndex = index + 1;
  const isLastThumb = index === thumbsLength - 1;
  const showOverlay = hiddenCount > 0 && isLastThumb && thumbsLength === 3;
  const isDisabled = showOverlay;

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
        />

        {showOverlay && (
          <span className={styles.overlay}>+{hiddenCount}</span>
        )}  
      </button>
  )
}
