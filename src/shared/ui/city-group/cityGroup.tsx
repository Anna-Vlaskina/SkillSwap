import { useState } from 'react';
import { CheckBoxComponentUI } from '../checkbox/CheckBoxComponentUI';
import { iconCheckBoxAccordion, iconAccordion, ICheckBoxItem, cityArray } from '../filter/_data';
import { ListExpander } from '../listExpander';
import styles from './cityGroup.module.css';

export interface ICityGroup<T> {
  array: Array<T>;
}

export const CityGroupUI = ({ array }: ICityGroup<ICheckBoxItem>) => {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const onChange = (value: string, checked: boolean) => {
    setCheckedItems(prev => ({ ...prev, [value]: checked }));
  };
  return (
    <div className={styles.cityContainer}>
      <CheckBoxComponentUI
        array={array}
        icon={iconCheckBoxAccordion}
        checkedItems={checkedItems}
        onChange={onChange}
      />
      <ListExpander icon={iconAccordion} text="Все города" />
    </div>
  );
};
