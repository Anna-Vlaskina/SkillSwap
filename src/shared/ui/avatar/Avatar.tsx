import React from 'react';
import { AvatarProps } from './type';
import styles from './Avatar.module.css';

const AvatarUI: React.FC<AvatarProps> = ({
  src, // из JSON будет передаваться url
  size = 'small',
  alt = 'User Avatar',
}) => {
  return (
    <div className={`${styles.avatar} ${styles[size]}`}>
      <img src={src} alt={alt} className={styles.image} />
    </div>
  );
};

export default AvatarUI;
