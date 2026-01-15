import { FC } from 'react';
import { useNavigate } from 'react-router-dom';

import { HeaderAuth } from '@/widgets/Layout/Header';
import { Footer } from '@/widgets/Layout/Footer';
import { IllustrationBlock } from '@/shared/ui/illustration-block';
import { ActionButtons } from '@/shared/ui/molecules/action-buttons';

import styles from '../ErrorPage.module.css';

export const ServerErrorPage: FC = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate('/');
  };

  const handleReportError = () => {
    console.log('Report error');
  };

  const mockUser = {
    name: 'Гость',
  };

  return (
    <div className={styles.page}>
      <HeaderAuth user={mockUser} />

      <main className={styles.content} role="main">
        <IllustrationBlock
          image={{
            src: 'src/shared/assets/images/error-500.png',
            alt: 'Ошибка сервера',
          }}
          title="На сервере произошла ошибка"
          description="Попробуйте позже или вернитесь на главную страницу"
        />

        <ActionButtons
          leftButton={{
            label: 'Сообщить об ошибке',
            onClick: handleGoHome,
            variant: 'outlined',
            fullWidth: true,
          }}
          rightButton={{
            label: 'На главную',
            onClick: handleReportError,
            variant: 'filled',
            fullWidth: true,
          }}
          gap={'lg'}
        />
      </main>
      
      <div className={styles.footer}>
          <Footer />
      </div>
    </div>
  );
};
