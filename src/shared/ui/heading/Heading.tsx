// src/shared/ui/atoms/heading/Heading.tsx
import React from "react";
import { HeadingProps } from "./type";
import styles from "./Heading.module.css";

export const Heading: React.FC<HeadingProps> = ({
  level,
  children,
  align = 'left',
  truncate,
  className,
  id,
  color
}) => {
  // Исправляем ошибку "Tag cannot be used as a JSX component"
  // Явно указываем, что Tag — это валидный HTML-элемент
  const Tag = `h${level}` as keyof React.JSX.IntrinsicElements;

  // Замена clsx: фильтруем пустые значения и соединяем через пробел
  const classes = [
    styles.heading,
    styles[`level${level}`],
    styles[align],
    truncate ? styles.truncate : "",
    className
  ].filter(Boolean).join(" ");

  return (
    <Tag 
      id={id} 
      className={classes}
      style={color ? { color } : undefined}
    >
      {children}
    </Tag>
  );
};