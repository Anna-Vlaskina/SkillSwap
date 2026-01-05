export interface OfferExchangeButtonProps {
  // Класс для стилизации
  className: string;
  /** Начальное состояние кнопки */
  initialState?: 'default' | 'confirmed';

  /**
   * Колбек клика.
   * Предназначен для будущего подключения модального окна
   * и бизнес-логики на уровне фичи.
   */
  onClick?: () => void;

  /** Растягивать кнопку на всю ширину контейнера */
  fullWidth?: boolean;

  /** Отключить кнопку */
  disabled?: boolean;
}
