import React from 'react';
import styles from './ProgressIndicator.module.css';
import { ProgressIndicatorProps } from './types';

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  steps = 3,
  currentStep,
  className = '',
  activeColor,
  inactiveColor,
}) => {
  const stepsArray = Array.from({ length: steps }, (_, i) => i + 1);

  const displayStep = Math.min(Math.max(currentStep, 1), steps);

  const customStyles = {
    '--progress-active-color': activeColor,
    '--progress-inactive-color': inactiveColor,
  } as React.CSSProperties;

  return (
    <div className={`${styles.wrapper} ${className}`} style={customStyles}>
      {/* Текстовый индикатор сверху */}
      <div className={styles.label}>
        Шаг {displayStep} из {steps}
      </div>

      <div 
        className={styles.container}
        role="progressbar"
        aria-label={`Прогресс: шаг ${displayStep} из ${steps}`}
        aria-valuenow={displayStep}
        aria-valuemin={1}
        aria-valuemax={steps}
      >
        {stepsArray.map((stepNumber) => {
          const isActive = stepNumber <= currentStep;
          return (
            <div
              key={stepNumber}
              className={`${styles.step} ${isActive ? styles.stepActive : ''}`}
              aria-current={stepNumber === currentStep ? 'step' : undefined}
            />
          );
        })}
      </div>
    </div>
  );
};