import { UserMetaProps } from './types';
import styles from './UserMeta.module.css'

export function UserMeta({
  city,
  ageText,
  size = 'sm',
  className,
  separator = ', ',
}: UserMetaProps) {
  const ariaLabel = `Местоположение: ${city}, возраст: ${ageText}`;
  const text = `${city}${separator}${ageText}`;
  const classes = [styles.meta, styles[size], className].filter(Boolean).join(' ');

  return (
    <p className={classes} aria-label={ariaLabel}>
      {text}
    </p>
  )
}