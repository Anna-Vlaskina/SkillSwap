import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeaderForm } from '@/widgets/Layout/Header';
import { LoginFormContainer } from '@/widgets/LoginForm';
import { IllustrationBlock } from '@/shared/ui/illustration-block';
import { Heading } from '@/shared/ui/heading';
import lightBulbImage from '@/shared/assets/images/light-bulb.png';
import styles from './LoginPage.module.css';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();

  // Callback-и для навигации
  const handleGoogleLogin = () => {
    // TODO: Реализовать Google OAuth
    console.log('Google login');
  };

  const handleAppleLogin = () => {
    // TODO: Реализовать Apple OAuth
    console.log('Apple login');
  };

  const handleRegister = () => {
    navigate('/registration');
  };

  const handleLoginSuccess = () => {
    navigate('/'); // Редирект на главную после успешного входа
  };

  const handleLogoClick = () => {
    navigate('/');
  };

  const handleClose = () => {
    navigate('/');
  };

  return (
    <div className={styles.page}>
      <HeaderForm onLogoClick={handleLogoClick} onClose={handleClose} />

      <div className={styles.content}>
        <div className={styles.header}>
          <Heading level={1} align="center" className={styles.title}>
            Вход
          </Heading>
        </div>

        <div className={styles.layout}>
          <div className={styles.formColumn}>
            <LoginFormContainer
              onGoogleLogin={handleGoogleLogin}
              onAppleLogin={handleAppleLogin}
              onRegister={handleRegister}
              onLoginSuccess={handleLoginSuccess}
            />
          </div>

          <div className={styles.illustrationColumn}>
            <IllustrationBlock
              image={{
                src: lightBulbImage,
                alt: 'Лампочка - символ знаний и навыков',
                width: 200,
                height: 200,
              }}
              title="С возвращением в SkillSwap!"
              description="Обменивайтесь знаниями и навыками с другими людьми"
              align="center"
              spacing="normal"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
