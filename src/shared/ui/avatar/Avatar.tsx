import React, { useState } from 'react';
import { AvatarProps } from './type';
import styles from './Avatar.module.css';

//url и alt текст в виде Инициалов будет браться из JSON

const AvatarUI: React.FC<AvatarProps> = ({ src, size, alt }) => {
  const [fallBack, setfallBack] = useState(false);
  const initial = alt ? alt.charAt(0).toUpperCase() : '?';

  const ImageError = () => {
    setfallBack(true);
  };

  return (
    <div className={`${styles.avatar} ${styles[size]}`}>
      {src && !fallBack ? (
        <img src={src} alt={alt} className={styles.image} onError={ImageError} />
      ) : (
        <div className={styles.placeholder}>{initial}</div>
      )}
    </div>
  );
};

export default AvatarUI;
