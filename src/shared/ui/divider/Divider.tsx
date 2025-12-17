import React, { FC } from 'react';
import styles from './Divider.module.css';

const Divider: FC = () => {
  return (
    <div className={styles.container}>
      <span>или</span>
    </div>
  );
};

export default Divider;
