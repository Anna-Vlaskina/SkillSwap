import style from './Checkbox.module.css';

interface ICheckBoxItemUI {
  id: string;
  icon?: React.ReactNode;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
}

const CheckBoxUI = ({ id, icon, checked = false, onChange }: ICheckBoxItemUI) => {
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


export default CheckBoxUI;
