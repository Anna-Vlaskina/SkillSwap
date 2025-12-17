import style from './Checkbox.module.css';
import { ICheckBoxItemUI } from './types';

export const CheckBoxUI = ({ id, icon, checked = false, onChange }: ICheckBoxItemUI) => {
  return (
    <label htmlFor={id} className={style.checkbox}>
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
        className={style.checkboxInput}
      />
      <span className={style.checkboxIndicator}>
        {checked && icon}
      </span>
    </label>
  );
};

