import React from 'react';
import { Logo } from '@/shared/ui/logo';
import { FooterProps } from './type';
import styles from './Footer.module.css';
import { Link } from 'react-router-dom';

export const Footer: React.FC<FooterProps> = ({ dottedIndices = [] }) => {
  const handleClick = (evt: React.MouseEvent<HTMLLIElement>) => {
    evt.preventDefault();
    console.log('clicked');
  };

  const item = [
    'О проекте',
    'Контакты',
    'Политика конфиденциальности',
    'Все навыки',
    'Блог',
    'Пользовательское соглашение',
  ];

  return (
    <footer className={styles.footer__container} aria-label="Подвал сайта">
      <div className={styles.logo__container}>
        <Link to="/" className={styles.logo_link} aria-label="Главная страница SkillSwap">
          <Logo text="SkillSwap" />
        </Link>
        <span className={styles.copyRight} aria-label="Авторские права SkillSwap 2025">
          SkillSwap - 2025
        </span>
      </div>
      <div className={styles.about}>
        <ul className={styles.about__list} aria-label="Навигационные ссылки">
          {item.map((text, index) => (
            <li
              key={index}
              onClick={handleClick}
              tabIndex={0}
              className={dottedIndices.includes(index) ? styles['with-dot'] : ''}
              aria-label={text}
            >
              {text}
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};
