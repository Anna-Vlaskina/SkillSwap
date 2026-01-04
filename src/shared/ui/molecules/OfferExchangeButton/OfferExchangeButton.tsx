import React, { useState } from 'react';
// Импортируем объект со стилями
import styles from './OfferExchangeButton.module.css';
import { OfferExchangeButtonProps } from './OfferExchangeButton.type';
import { Icon } from '../../icon';

export const OfferExchangeButtonUI: React.FC<OfferExchangeButtonProps> = ({
  className = '',
  initialState = 'default',
  onClick,
  fullWidth = false,
  disabled = false,
}) => {
  const [status, setStatus] = useState<'default' | 'confirmed'>(initialState);

  const handleClick = () => {
    if (status === 'default') {
      setStatus('confirmed');
      // Для подключения через колбек
      if (onClick) {
        onClick();
      }
    }
  };

  // Смена классы для вида кнопки
  const buttonClasses = [
    styles['offer-exchange-button'], // Основной класс
    styles[`offer-exchange-button--${status}`], // Динамичекский статус
    fullWidth ? styles['offer-exchange-button--full-width'] : '',
    className,
  ]
    .filter(Boolean)
    .join(' '); // Склеиваем всё в одну строчку, через пробел

  return (
    <button
      className={buttonClasses}
      onClick={handleClick}
      disabled={disabled || status === 'confirmed'}
      type="button"
    >
      {status === 'default' && 'Предложить обмен'}
      {status === 'confirmed' && (
        <>
          <Icon name="clock" className={styles.button_icon} />
          <span>Обмен предложен</span>
        </>
      )}
    </button>
  );
};
