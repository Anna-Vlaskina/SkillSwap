<<<<<<<< HEAD:src/widgets/Filters/cityGroup/cityGroup.tsx
import { useState } from 'react';
import styles from './cityGroup.module.css';
import { ListItem } from '@/shared/ui/molecules/ListItem/listItem';
import { OptionList } from '@/shared/lib/helpers/optionList';
import { iconCheckBoxAccordion } from '@/widgets/Filters/AccordionGroup/_data/_data';
import { IListItem } from '@/shared/ui/molecules/ListItem/types';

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
========
import styles from './cityGroup.module.css';
import { OptionList } from '@/shared/lib/helpers/optionList';
import { iconCheckBoxAccordion } from '@/widgets/AccordionGroup/_data/_data';
import { useState } from 'react';
import { ListItem } from '../ListItem';
import { IListItem } from '../ListItem/types';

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
>>>>>>>> c3045553e69089ecf3e769fdfcde866b9f544734:src/shared/ui/molecules/cityGroup/cityGroup.tsx
