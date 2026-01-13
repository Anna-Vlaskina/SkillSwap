import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeaderForm } from '@/widgets/Layout/Header';
import { LoginForm } from '@/widgets/LoginForm';
import { IllustrationBlock } from '@/shared/ui/illustration-block';
import { Heading } from '@/shared/ui/heading';
import { useAuth } from '@/features/auth';
import lightBulbImage from '@/shared/assets/images/light-bulb.png';
import styles from './LoginPage.module.css';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, error, isLoading, isAuthenticated } = useAuth();
  const [formData, setFormData] = useState<{ email?: string; password?: string }>({
    email: '',
    password: '',
  });

  // Редирект на главную при успешной авторизации
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleFormChange = (data: { email?: string; password?: string }) => {
    setFormData(data);
  };

  const handleLogin = async () => {
    if (!formData.email || !formData.password) {
      return;
    }

    try {
      await login({
        email: formData.email,
        password: formData.password,
      });
      // Редирект произойдет автоматически через useEffect
    } catch (err) {
      // Ошибка обрабатывается в useAuth и отображается через error
    }
  };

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
            <LoginForm
              data={formData}
              onChange={handleFormChange}
              onGoogleLogin={handleGoogleLogin}
              onAppleLogin={handleAppleLogin}
              onLogin={handleLogin}
              onRegister={handleRegister}
              errors={error || undefined}
              isLoading={isLoading}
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
