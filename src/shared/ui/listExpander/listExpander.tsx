import styles from './listExpander.module.css';

type textColor = 'green' | 'red';

export interface IListExpander {
  icon?: React.ReactNode;
  text?: string;
  colorText: textColor;
}

export const ListExpander = ({ icon, text, colorText }: IListExpander) => {
  return (
    <button className={styles.expanderButton} type="button">
      <span className={colorText === 'green' ? styles.colorGreen : ''}>{text && text}</span>
      {icon && <div className={styles.iconContainer}>{icon}</div>}
    </button>
  );
};
