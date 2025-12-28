// AccordionItemUI — отдельный элемент с чекбоксом

import { CheckBoxUI } from '../../shared/ui/checkbox/Checkbox';
import style from './listItem.module.css';
import { IListItem } from './types';

export const ListItem = ({ label, value, icon, checked, onChange }: IListItem) => (
  <>
    <div className={style.checkboxItemContainer}>
      <CheckBoxUI id={value} icon={icon} checked={checked} onChange={onChange} />
      <label htmlFor={value}>{label}</label>
    </div>
  </>
);
