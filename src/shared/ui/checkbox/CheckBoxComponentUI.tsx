// AccordionComponentUI — рендерит список элементов аккордеона

import { ICheckBoxComponentUI } from '../accordion/AccordioComponentUI/types';
import { CheckBoxItemUI } from '../accordion/Checkbox-itemUI/checkboxItemUI';

export const CheckBoxComponentUI = ({
  array,
  icon,
  checkedItems,
  onChange,
}: ICheckBoxComponentUI) => {
  return (
    <>
      {array.map(item => (
        <CheckBoxItemUI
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
