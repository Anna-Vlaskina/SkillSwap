// AccordionGroupUI - групповой компонент аккордеона
// с возможностью выбора элементов внутри каждого аккордеона.

import { useState } from 'react';
import { AccordionUI } from '../../shared/ui/accordion/Accordion';
import styles from './accordionGroup.module.css';
import { CheckBoxUI } from '../../shared/ui/checkbox';
import { IAccordionGroupUI } from './types';
import { ListItem } from '../List-item';
import { OptionList } from '@/shared/lib/helpers/optionList';
import { IListItem } from '@/features/filter/data/_data';

export const AccordionGroup = ({
  array,
  iconCheckBoxAccordion,
  iconCheckBoxItemAccordion,
  iconAccordion,
}: IAccordionGroupUI) => {
  // Состояние открытого аккордеона
  const [openId, setOpenId] = useState<string | null>(null);
  // Состояние отмеченных элементов в аккордеонах
  const [checkedItemsMap, setCheckedItemsMap] = useState<Record<string, Record<string, boolean>>>(
    {}
  );
  // Функция для переключения аккордеона
  const toggle = (id: string) => {
    setOpenId(prev => (prev === id ? null : id));
    console.log(checkedItemsMap);
  };

  return (
    <>
      <div className={styles.accordionsGroupContainer}>
        {array.map(item => {
          const isAnyChecked = Object.values(checkedItemsMap[item.labelId] || {}).some(Boolean);
          return (
            <div key={item.labelId} className={styles.accordionsContainer}>
              <div className={styles.checkBoxWrapper}>
                <CheckBoxUI
                  icon={iconCheckBoxAccordion}
                  id={item.labelId}
                  checked={isAnyChecked || openId === item.labelId}
                  onChange={() => toggle(item.labelId)}
                />
              </div>
              <AccordionUI
                value={openId === item.labelId ? item.labelId : undefined}
                onValueChange={val => setOpenId(val || null)}
                id={item.labelId}
                labelText={item.labelText}
                icon={iconAccordion}
              >
                <OptionList<IListItem>
                  array={item.items}
                  component={ListItem}
                  mapProps={child => ({
                    checked: !!checkedItemsMap[item.labelId]?.[child.value],
                    onChange: (checked: boolean) =>
                      setCheckedItemsMap(prev => ({
                        ...prev,
                        [item.labelId]: { ...prev[item.labelId], [child.value]: checked },
                      })),
                    icon: iconCheckBoxItemAccordion,
                    label: child.label,
                    value: child.value,
                  })}
                />
              </AccordionUI>
            </div>
          );
        })}
      </div>
    </>
  );
};
