import React from "react";
import { IllustrationBlockProps } from "./type";
import { Image } from "../image";
import { Heading } from "../heading";
import { Text } from "../text";
import styles from './IllustrationBlock.module.css'

export const IllustrationBlock: React.FC<IllustrationBlockProps> = ({
  image,
  title,
  description,
  align = 'center',
  spacing = 'normal',
  className = '',
}) => {
  const containerClasses = [
    styles.container,
    styles[align],           
    styles[spacing],         
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={containerClasses}>
      <div className={styles.imageWrapper}>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
        />
      </div>
      
      <div className={styles.content}>
        <Heading level={3} align={align} className={styles.title}>
          {title}
        </Heading>
        
        <Text className={styles.description} align={align}>
          {description}
        </Text>
      </div>
    </div>
  );
};
