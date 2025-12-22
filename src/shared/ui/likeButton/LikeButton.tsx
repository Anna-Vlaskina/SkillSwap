import { type FC, KeyboardEvent } from 'react';
import { type LikeButtonProps } from './types';
import styles from './LikeButton.module.css';

const HeartIcon = ({ filled, size = 16 }: { filled: boolean; size?: number }) => {
  if (filled) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="0"
        className={styles.heartIcon}
      >
        {/*  из like-fill.svg */}
        <path 
          d="M7.95 4C5.216 4 3 6.152 3 8.807 3 13.614 8.85 17.983 12 19c3.15-1.017 9-5.386 9-10.193C21 6.152 18.784 4 16.05 4A4.99 4.99 0 0 0 12 6.042 4.99 4.99 0 0 0 7.95 4z" 
        />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={styles.heartIcon}
    >
      {/* из like.svg */}
      <path 
        d="M7.95 4C5.216 4 3 6.152 3 8.807 3 13.614 8.85 17.983 12 19c3.15-1.017 9-5.386 9-10.193C21 6.152 18.784 4 16.05 4A4.99 4.99 0 0 0 12 6.042 4.99 4.99 0 0 0 7.95 4" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
    </svg>
  );
};

const LikeButton: FC<LikeButtonProps> = ({
  liked,
  onToggle,
  className = '',
  ariaLabel,
  disabled = false,
  showCount = false,
  count = 0,
  size = 'sm'
}) => {
  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!disabled) {
        onToggle();
      }
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled && onToggle) {
      onToggle();
    }
  };

  const defaultAriaLabel = liked 
    ? 'Удалить из избранного' 
    : 'Добавить в избранное';

  const iconSize = size === 'sm' ? 16 : 24;

  return (
    <div className={`${styles.wrapper} ${className}`.trim()}>
      <button
        type="button"
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        className={`${styles.like} ${liked ? styles.is_active : ''} ${styles[size]}`.trim()}
        aria-label={ariaLabel || defaultAriaLabel}
        aria-pressed={liked}
      >
        <HeartIcon filled={liked} size={iconSize} />
      </button>
      
      {showCount && count > 0 && (
        <span className={styles.count}>{count}</span>
      )}
    </div>
  );
};

// Компонент для обратной совместимости
export const Like: FC<Omit<LikeButtonProps, 'liked' | 'onToggle'> & {
  isLiked?: boolean;
  onClick?: () => void;
}> = ({ isLiked = false, onClick, ...props }) => {
  return (
    <LikeButton
      liked={isLiked}
      onToggle={onClick || (() => {})}
      {...props}
    />
  );
};

export default LikeButton;