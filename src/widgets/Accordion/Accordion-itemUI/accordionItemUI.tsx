// AccordionItemUI — отдельный элемент с чекбоксом

import { CheckBoxUI } from '../../../shared/ui/checkbox/Checkbox';
import style from './accordionItem.module.css';
import { IAccordionItemUI } from './types';

export const AccordionItemUI = ({ label, value, icon, checked, onChange }: IAccordionItemUI) => (
  <>
    <div className={style.checkboxItemContainer}>
      <CheckBoxUI id={value} icon={icon} checked={checked} onChange={onChange} />
      <label htmlFor={value}>{label}</label>
    </div>
  </>
);
