import styles from './listExpander.module.css';

type textColor = 'green' | 'red';

export interface IListExpander {
  icon?: React.ReactNode;
  text?: string;
  colorText: textColor;
  onClick?: () => void;
}

export const ListExpander = ({ icon, text, colorText, onClick }: IListExpander) => {
  return (
    <button className={styles.expanderButton} type="button" onClick={onClick}>
      <span className={colorText === 'green' ? styles.colorGreen : ''}>{text && text}</span>
      {icon && <div className={styles.iconContainer}>{icon}</div>}
    </button>
  );
};
