export interface ModalProps {
  /** Контролирует открытие/закрытие модального окна */
  isOpen: boolean;
  /** Функция вызывается при закрытии модального окна */
  onClose: () => void;
  /** Содержимое модального окна */
  children: React.ReactNode;
  /** Закрывать при клике на оверлей */
  closeOnBackdropClick?: boolean;
  /** Закрывать при нажатии Escape */
  closeOnEscape?: boolean;
  /** Блокировать скролл при открытии */
  lockScroll?: boolean;
  /** Дополнительные классы для контейнера модального окна */
  className?: string;
  /** Дополнительные классы для оверлея */
  overlayClassName?: string;
}