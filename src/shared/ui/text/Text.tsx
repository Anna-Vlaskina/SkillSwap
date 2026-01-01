import React from "react";
import { TextProps } from "./types";
import styles from './Text.module.css';

export const Text: React.FC<TextProps> = ({
  as: Tag = 'p', 
  variant = 'body',
  children,
  color,
  align = 'left',
  truncate = false,
  maxLines,
  weight = 'normal',
  className,
}) => {
  const isLineClamp = maxLines !== undefined && maxLines > 0;

  const classes = [
    styles.text,
    styles[variant],
    styles[align],
    styles[weight],
    truncate ? styles.truncate : "",
    isLineClamp ? styles.lineClamp : "",
    className
  ].filter(Boolean).join(" ");

  const inlineStyles: React.CSSProperties = {
    color: color,
    WebkitLineClamp: isLineClamp ? maxLines : undefined,
  };

  return (
    <Tag className={classes} style={inlineStyles}>
      {children}
    </Tag>
  );
};