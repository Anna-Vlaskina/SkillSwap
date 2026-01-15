import React, { useState } from 'react';
import { HeaderForm } from '@/widgets/Layout/Header';
import { RegistrationWizard, RegistrationData } from '@/widgets/Registration/Registration';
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
  const [showWizard, setShowWizard] = useState(true);

  const handleClose = () => {
    setShowWizard(false);
    onClose?.();
  };

  return (
    <div className={styles.page}>
      <HeaderForm 
        onLogoClick={onLogoClick}
        onClose={handleClose}
      />
      
      <main className={styles.main}>
        {showWizard && (
          <RegistrationWizard
            initialStep={initialStep}
            onRegistrationComplete={onRegistrationComplete}
            onCancel={onCancel}
          />
        )}
      </main>
    </div>
  );
};