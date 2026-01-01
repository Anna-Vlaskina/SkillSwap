import { useState } from 'react';
import styles from './cityGroup.module.css';
import { ListItem } from '@/widgets/List-item/listItem';
import { OptionList } from '@/shared/lib/helpers/optionList';
import { iconCheckBoxAccordion } from '@/widgets/AccordionGroup/_data/_data';
import { IListItem } from '@/widgets/List-item/types';

export interface ICityGroup<T> {
  array: Array<T>;
}

export const CityGroupUI = ({ array }: ICityGroup<IListItem>) => {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const onChange = (value: string, checked: boolean) => {
    setCheckedItems(prev => ({ ...prev, [value]: checked }));
  };
  return (
    <div className={styles.cityContainer}>
      <OptionList
        array={array}
        component={ListItem}
        mapProps={item => ({
          checked: !!checkedItems[item.value],
          onChange: (checked: boolean) => onChange(item.value, checked),
          icon: iconCheckBoxAccordion,
          label: item.label,
          value: item.value,
        })}
        getKey={item => item.value}
      />
    </div>
  );
};
