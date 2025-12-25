import styles from './listExpander.module.css';

export interface IListExpander {
  icon: React.ReactNode;
  text: string;
}

export const ListExpander = ({ icon, text }: IListExpander) => {
  return (
    <button className={styles.expanderButton} type="button">
      <span>{text}</span>
      <div className={styles.iconContainer}>{icon}</div>
    </button>
  );
};
