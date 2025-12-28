import { useState } from 'react';
import styles from './cityGroup.module.css';
import { IListItem, iconCheckBoxAccordion } from '@/features/filter/data/_data';
import { ListItem } from '@/widgets/List-item/listItem';
import { OptionList } from '@/shared/lib/helpers/optionList';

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
      <OptionList<IListItem>
        array={array}
        component={ListItem}
        mapProps={item => ({
          checked: !!checkedItems[item.value],
          onChange: (checked: boolean) => onChange(item.value, checked),
          icon: iconCheckBoxAccordion,
          label: item.label,
          value: item.value,
        })}
      />
    </div>
  );
};
