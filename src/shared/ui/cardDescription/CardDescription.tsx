import clsx from 'clsx'
import styles from './CardDescription.module.css'
import type {CardDescriptionProps}  from './CardDescription.types'



const CardDescription =({
  text,
  align = 'justify',
  maxLines = 3,
  className,
  showTooltip = true,
  children,
}: CardDescriptionProps) => {
  const content = text?.trim();
  const hasContent = Boolean(content);
  const hasChildren = children !== undefined && children !== null;

  if (!content && !hasChildren) return null;

  const paragraphClassName = clsx(
    styles.description,
    align === 'left' ? styles.left : styles.justify,
    className,
  );


  return (
    <p role="text"
    className={paragraphClassName}
    style={{ '--card-description-lines': maxLines } as React.CSSProperties}
    title={showTooltip && hasContent ? content : undefined}
    >
      {hasChildren && children}
      {hasContent && content}
    </p>
  )
}

export default CardDescription