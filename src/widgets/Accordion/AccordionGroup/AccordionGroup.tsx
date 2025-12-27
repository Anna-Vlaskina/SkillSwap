// AccordionComponentUI — рендерит список элементов аккордеона

import { IAccordionItem } from '@/features/filter/data/_data';
import { AccordionItemUI } from '../Accordion-itemUI/accordionItemUI';

interface IAccordionGroup {
  array: Array<IAccordionItem>;
  icon: React.ReactNode;
  checkedItems: Record<string, boolean>;
  onChange: (value: string, checked: boolean) => void;
}

export const AccordionGroup = ({ array, icon, checkedItems, onChange }: IAccordionGroup) => {
  return (
    <>
      {array.map(item => (
        <AccordionItemUI
          checked={!!checkedItems[item.value]}
          onChange={checked => onChange(item.value, checked)}
          key={item.value}
          icon={icon}
          label={item.label}
          value={item.value}
        />
      ))}
    </>
  );
};
