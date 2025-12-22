// AccordionComponentUI — рендерит список элементов аккордеона

import { AccordionItemUI } from '../Accordion-itemUI';
import { IAccordionComponentUI } from './types';

export const AccordionComponentUI = ({ array, icon, checkedItems, onChange }: IAccordionComponentUI) => {
  return (
    <>
      {array.map((item) => (
        <AccordionItemUI
          checked={!!checkedItems[item.value]}
          onChange={(checked) => onChange(item.value, checked)}
          key={item.value}
          icon={icon} label={item.label}
          value={item.value} />
      ))}
    </>
  );
}