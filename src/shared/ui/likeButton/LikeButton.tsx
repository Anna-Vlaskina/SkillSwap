import { type FC, KeyboardEvent } from 'react';
import { type LikeButtonProps } from './types';
import { Icon } from '../icon';
import styles from './LikeButton.module.css';

const LikeButton: FC<LikeButtonProps> = ({
  liked,
  onToggle,
  className = '',
  ariaLabel,
  disabled = false,
  colorUnchecked,
  colorChecked,
  showCount = false,
  count = 0,
  size = 'sm',
  stopPropagation = true
}) => {
  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if ((e.key === ' ' || e.key === 'Enter') && !disabled && onToggle) {
      if (e.key === ' ') {
        e.preventDefault(); // Предотвращаем скролл только для Space
      }
      onToggle();
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // Останавливаем всплытие по умолчанию (можно отключить через пропс)
    if (stopPropagation) {
      e.stopPropagation();
    }
    
    if (!disabled && onToggle) {
      onToggle();
    }
  };

  const defaultAriaLabel = liked 
    ? 'Удалить из избранного' 
    : 'Добавить в избранное';

  const iconSize = 16;

  const buttonStyle = colorUnchecked || colorChecked ? {
    color: liked ? (colorChecked || 'var(--accent-color)') : (colorUnchecked || 'var(--text-color)')
  } : undefined;

  return (
    <div className={`${styles.wrapper} ${className}`.trim()}>
      <button
        type="button"
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        className={`${styles.like} ${liked ? styles.is_active : ''}`.trim()}
        aria-label={ariaLabel || defaultAriaLabel}
        aria-pressed={liked}
        style={buttonStyle}
      >
        <Icon 
          name={liked ? 'like-fill' : 'like'}
          size={iconSize}
        />
      </button>
      
      {showCount && (
        <span className={styles.count}>{count > 0 ? count : 0}</span>
      )}
    </div>
  );
};


export default LikeButton;