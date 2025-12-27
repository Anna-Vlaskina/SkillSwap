// AccordionGroupUI - групповой компонент аккордеона
// с возможностью выбора элементов внутри каждого аккордеона.

import { useState } from 'react';
import { AccordionUI } from '../../../shared/ui/accordion/Accordion';
import styles from './accordionGroup.module.css';
import { CheckBoxUI } from '../../../shared/ui/checkbox';
import { IAccordionGroupUI } from './types';
import { AccordionGroup } from '../AccordionGroup/AccordionGroup';

export const AccordionGroupUI = ({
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
              <CheckBoxUI
                icon={iconCheckBoxAccordion}
                id={item.labelId}
                checked={isAnyChecked || openId === item.labelId}
                onChange={() => toggle(item.labelId)}
              />
              <AccordionUI
                value={openId === item.labelId ? item.labelId : undefined}
                onValueChange={val => setOpenId(val || null)}
                id={item.labelId}
                labelText={item.labelText}
                icon={iconAccordion}
              >
                <AccordionGroup
                  icon={iconCheckBoxItemAccordion}
                  array={item.items}
                  checkedItems={checkedItemsMap[item.labelId] || {}}
                  onChange={(value, checked) =>
                    setCheckedItemsMap(prev => ({
                      ...prev,
                      [item.labelId]: { ...prev[item.labelId], [value]: checked },
                    }))
                  }
                />
              </AccordionUI>
            </div>
          );
        })}
      </div>
    </>
  );
};
