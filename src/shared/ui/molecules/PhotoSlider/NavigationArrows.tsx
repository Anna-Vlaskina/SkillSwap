import clsx from "clsx";
import { Icon } from "../../icon";
import styles from "./PhotoSlider.module.css"

type NavigationArrowsProps = {
  onPrev: () => void;
  onNext: () => void;
  isBeginning: boolean;
  isEnd: boolean;
};

export function NavigationArrows({
  onPrev,
  onNext,
  isBeginning,
  isEnd,
}: NavigationArrowsProps) {
  return (
    <>
      <button
        type="button"
        disabled={isBeginning}
        className={clsx(styles.arrow, styles.arrowPrev, {
          [styles.arrowDisabled]: isBeginning,
        })}
        onClick={onPrev}
        aria-label="Предыдущее фото"
      >
        <Icon name="chevron-right" size={12} className={styles.arrowIconPrev} />
      </button>

      <button
        type="button"
        disabled={isEnd}
        className={clsx(styles.arrow, styles.arrowNext, {
          [styles.arrowDisabled]: isEnd,
        })}
        onClick={onNext}
        aria-label="Следующее фото"
      >
        <Icon name="chevron-right" size={12} />
      </button>
    </>
  );
}
