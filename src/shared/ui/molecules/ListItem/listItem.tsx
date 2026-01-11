// AccordionItemUI — отдельный элемент с чекбоксом

import { CheckBoxUI } from '../../checkbox/Checkbox';
import style from './listItem.module.css';
import { IListItemComponent } from './types';

export const ListItem = ({ label, value, icon, checked, onChange }: IListItemComponent) => (
  <>
    <div className={style.checkboxItemContainer}>
      <CheckBoxUI id={value} icon={icon} checked={checked} onChange={onChange} />
      <label htmlFor={value}>{label}</label>
    </div>
  </>
);
