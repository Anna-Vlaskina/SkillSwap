import styles from './listExpander.module.css';

type textColor = 'green' | 'red';

export interface IListExpander {
  icon?: React.ReactNode;
  text?: string;
  colorText: textColor;
  onClick?: () => void;
  isOpen?: boolean;
}

export const ListExpander = ({ icon, text, colorText, onClick, isOpen }: IListExpander) => {
  return (
    <button className={styles.expanderButton} type="button" onClick={onClick}>
      <span className={colorText === 'green' ? styles.colorGreen : ''}>{text && text}</span>
      {icon && <div className={`${styles.iconContainer} ${isOpen ? styles.listOpen : ''}`}>{icon}</div>}
    </button>
  );
};