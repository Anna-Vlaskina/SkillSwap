import { useState } from 'react';
import { AccordionGroup } from '../../../widgets/Accordion/AccordionGroup/AccordionGroup';
import styles from './cityGroup.module.css';
import { IAccordionItem, iconCheckBoxAccordion } from '@/features/filter/data/_data';

export interface ICityGroup<T> {
  array: Array<T>;
}

export const CityGroupUI = ({ array }: ICityGroup<IAccordionItem>) => {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const onChange = (value: string, checked: boolean) => {
    setCheckedItems(prev => ({ ...prev, [value]: checked }));
  };
  return (
    <div className={styles.cityContainer}>
      <AccordionGroup
        array={array}
        icon={iconCheckBoxAccordion}
        checkedItems={checkedItems}
        onChange={onChange}
      />
    </div>
  );
};
