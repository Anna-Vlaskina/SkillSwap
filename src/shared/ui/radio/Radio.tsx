import styles from './Radio.module.css';

interface IRadioItemUI {
  title?: string;
  value: string;
  name: string;
  checked?: boolean;
  onChange?: (value: string) => void;
}

const RadioItemUI = ({ title, value, name, checked, onChange }: IRadioItemUI) => (
  <label className={styles.radioItemContainer}>

    <input
      type="radio"
      name={name}
      value={value}
      checked={checked}
      onChange={() => onChange?.(value)}
      className={styles.radioInput}
    />

    <div className={styles.radioItem}>
      <span className={styles.radioItemActive} />
    </div>

    <span className={styles.radioItemTitle}>{title}</span>
  </label>
);

export default RadioItemUI;
