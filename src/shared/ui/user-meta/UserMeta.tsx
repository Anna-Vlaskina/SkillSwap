import { UserMetaProps } from './types';
import styles from './UserMeta.module.css'

const getAgeWord = (age: number) => {
  const mod10 = age % 10;
  const mod100 = age % 100;
  if (mod10 === 1 && mod100 !== 11) return 'год';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'года';
  return 'лет';
};

export function UserMeta({
  city,
  age,
  size = 'sm',
  className,
  separator = ', ',
}: UserMetaProps) {
  const ageWord = getAgeWord(age)
  const ariaLabel = `Местоположение: ${city}, возраст: ${age} ${ageWord}`;
  const text = `${city}${separator}${age} ${ageWord}`;
  const classes = [styles.meta, styles[size], className].filter(Boolean).join(' ');

  return (
    <p className={classes} aria-label={ariaLabel}>
      {text}
    </p>
  )
}