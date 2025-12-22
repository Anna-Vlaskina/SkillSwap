import React, { useEffect, useRef } from 'react';
import styles from './Modal.module.css';
import { ModalProps } from './type';

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  closeOnBackdropClick = true,
  closeOnEscape = true,
  lockScroll = true,
  className = '',
  overlayClassName = '',
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<Element | null>(null);

  // Управление скроллом и обработкой Escape
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && closeOnEscape) {
        onClose();
      }
    };

    if (isOpen) {
      // Блокировка скролла
      if (lockScroll) {
        document.body.style.overflow = 'hidden';
      }
      
      // Обработка Escape
      if (closeOnEscape) {
        document.addEventListener('keydown', handleEscape);
      }
      
      // Управление фокусом
      previousActiveElement.current = document.activeElement;
      modalRef.current?.focus();
    }

    return () => {
      if (lockScroll) {
        document.body.style.overflow = 'unset';
      }
      
      if (closeOnEscape) {
        document.removeEventListener('keydown', handleEscape);
      }
      
      // Возврат фокуса
      (previousActiveElement.current as HTMLElement)?.focus();
    };
  }, [isOpen, onClose, lockScroll, closeOnEscape]);

  // Клик по оверлею
  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (closeOnBackdropClick && event.target === event.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className={`${styles.overlay} ${isOpen ? styles.open : ''} ${overlayClassName}`}
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
    >
      <div
        ref={modalRef}
        className={`${styles.modal} ${className}`}
        tabIndex={-1}
      >
        <div className={styles.content}>
          {children}
        </div>
      </div>
    </div>
  );
};