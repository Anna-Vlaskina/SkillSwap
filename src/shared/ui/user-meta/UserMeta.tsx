import { UserMetaProps } from './types';
import styles from './UserMeta.module.css'
import { formatAge } from '@/shared/lib/helpers/formatAge';

export function UserMeta({
  city,
  age,
  size = 'sm',
  className,
  separator = ', ',
}: UserMetaProps) {
  const ageText = formatAge(age)
  const ariaLabel = `Местоположение: ${city}, возраст: ${ageText}`;
  const text = `${city}${separator}${ageText}`;
  const classes = [styles.meta, styles[size], className].filter(Boolean).join(' ');

  return (
    <p className={classes} aria-label={ariaLabel}>
      {text}
    </p>
  )
}