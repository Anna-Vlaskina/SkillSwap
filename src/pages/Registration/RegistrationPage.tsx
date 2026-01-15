import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeaderForm } from '@/widgets/Layout/Header';
import { RegistrationWizard } from '@/widgets/Registration/Registration';
import type { RegistrationData } from '@/features/registration';
import { ButtonUI } from '@/shared/ui/button';
import styles from './RegistrationPage.module.css';

export interface RegistrationPageProps {
  onLogoClick?: () => void;
  onClose?: () => void;
  onRegistrationComplete?: (data: RegistrationData) => void;
  onCancel?: () => void;
  initialStep?: number;
}

export const RegistrationPage: React.FC<RegistrationPageProps> = ({
  onLogoClick,
  onClose,
  onRegistrationComplete,
  onCancel,
  initialStep = 1,
}) => {
  const navigate = useNavigate();
  const [showWizard, setShowWizard] = useState(true);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleClose = () => {
    setShowWizard(false);
    if (onClose) {
      onClose();
      return;
    }
    navigate('/');
  };

  const handleRegistrationComplete = (data: RegistrationData) => {
    onRegistrationComplete?.(data);
    setShowWizard(false);
    setIsCompleted(true);
  };

  const handleGoLogin = () => navigate('/login');
  const handleGoHome = () => navigate('/');

  return (
    <div className={styles.page}>
      <HeaderForm 
        onLogoClick={onLogoClick}
        onClose={handleClose}
      />
      
      <main className={styles.main}>
        {showWizard && !isCompleted && (
          <RegistrationWizard
            initialStep={initialStep}
            onRegistrationComplete={handleRegistrationComplete}
            onCancel={onCancel}
          />
        )}
        {isCompleted && (
          <div className={styles.success}>
            <h1 className={styles.successTitle}>Регистрация завершена</h1>
            <p className={styles.successText}>
              Теперь вы можете войти в аккаунт и начать пользоваться SkillSwap.
            </p>
            <div className={styles.successActions}>
              <ButtonUI label="Войти" variant="filled" onClick={handleGoLogin} />
              <ButtonUI label="На главную" variant="outlined" onClick={handleGoHome} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};