import styles from './cityGroup.module.css';
import { OptionList } from '@/shared/lib/helpers/optionList';
import { useState } from 'react';
import { ListItem } from '@/shared/ui/molecules/ListItem';
import { ICityGroup } from './type';
import { IListItem } from '@/widgets/FiltersPanel/mock-data-filter/types';
import { iconCheckBoxItemAccordion } from '@/widgets/FiltersPanel/mock-data-filter/icon-svg-filter';

export const CityGroupUI = ({ array, onCityChange, showAll, selectCity }: ICityGroup<IListItem>) => {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const onChange = (value: string, checked: boolean) => {
    setCheckedItems(prev => ({ ...prev, [value]: checked }));
  };

  const visibleCount = showAll ? array.length : 3; // показываем 3 города по умолчанию

  return (
    <div className={styles.cityContainer}>
      <OptionList
        array={array.slice(0, visibleCount)}
        component={ListItem}
        mapProps={item => ({
          checked: selectCity ? selectCity.includes(item.value) : !!checkedItems[item.value],
          onChange: (checked: boolean) => {
            onChange(item.value, checked);
            onCityChange?.(item.value, checked);
          },
          icon: iconCheckBoxItemAccordion,
          label: item.label,
          value: item.value,
        })}
        getKey={item => item.value}
      />
    </div>
  );
};