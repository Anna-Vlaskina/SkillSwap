// AccordionGroupUI - групповой компонент аккордеона
// с возможностью выбора элементов внутри каждого аккордеона.

import { useState } from 'react';
import { AccordionUI } from '../../../shared/ui/molecules/accordion/Accordion';
import styles from './accordionGroup.module.css';
import { CheckBoxUI } from '../../../shared/ui/checkbox';
import { IAccordionGroupUI } from './types';
import { ListItem } from '../../../shared/ui/molecules/ListItem';
import { OptionList } from '@/shared/lib/helpers/optionList';

export const AccordionGroup = ({
  array,
  iconCheckBoxAccordion,
  iconCheckBoxItemAccordion,
  iconAccordion,
  onSkillsChange,
  showAll,
  skills,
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

  const visibleCount = showAll ? array.length : 1;

  return (
    <>
      <div className={styles.accordionsGroupContainer}>
        {array.slice(0, visibleCount).map(item => {
          const isAnyChecked = skills
            .map(skill => item.items.find(item => item.label === skill))
            .some(Boolean);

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
                <OptionList
                  array={item.items}
                  component={ListItem}
                  mapProps={child => ({
                    // checked: !!checkedItemsMap[item.labelId]?.[child.value],
                    checked: skills.includes(child.label),
                    onChange: (checked: boolean) => {
                      setCheckedItemsMap(prev => ({
                        ...prev,
                        [item.labelId]: { ...prev[item.labelId], [child.value]: checked },
                      }));

                      onSkillsChange?.(child.label, checked);
                    },
                    icon: iconCheckBoxItemAccordion,
                    label: child.label,
                    value: child.value,
                  })}
                  getKey={child => child.value}
                />
              </AccordionUI>
            </div>
          );
        })}
      </div>
    </>
  );
};
