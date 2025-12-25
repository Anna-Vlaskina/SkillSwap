// CheckBoxItemUI — отдельный элемент с чекбоксом

import { CheckBoxUI } from '../../checkbox/Checkbox';
import style from './checkboxItem.module.css';
import { IAccordionItemUI } from './types';

export const CheckBoxItemUI = ({ label, value, icon, checked, onChange }: IAccordionItemUI) => (
  <>
    <div className={style.checkboxItemContainer}>
      <CheckBoxUI id={value} icon={icon} checked={checked} onChange={onChange} />
      <label htmlFor={value}>{label}</label>
    </div>
  </>
);
