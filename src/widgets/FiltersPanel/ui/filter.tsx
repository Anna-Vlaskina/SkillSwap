import { ListExpander } from '@/shared/ui/listExpander';
import {
  LearnRadioArray,
  accordionArray,
  iconAccordion,
  iconCheckBoxAccordion,
  iconCheckBoxItemAccordion,
  GenderRadioArray,
  cityArray,
  typeRadioArray,
} from '../data/_data';
import styles from './filter.module.css';
import { OptionList } from '@/shared/lib/helpers/optionList';
import { RadioItemUI } from '@/shared/ui/radio';
import { CityGroupUI } from '@/shared/ui/molecules/cityGroup';
import { AccordionGroup } from '@/widgets/Filters/AccordionGroup/accordionGroup';
import { IRadioItemUI } from '@/shared/ui/radio/types';
import { Heading } from '@/shared/ui/heading';

const FilterUI = () => {
  return (
    <>
      {/* <h2 className={styles.title}>Фильтры</h2> */}
      <Heading fontWeight='medium' level={2} className={styles.title}>Фильтры</Heading>
      <div className={styles.container}>
        <div className={styles.radioGroup}>
          <OptionList<typeRadioArray, IRadioItemUI>
            array={LearnRadioArray}
            component={RadioItemUI}
            mapProps={item => ({
              title: item.title,
              value: item.value,
              name: item.name,
            })}
            getKey={item => item.value}
          />
        </div>
        <section className={styles.selectWrapper}>
          <h3 className={styles.subTitle}>Навыки</h3>
          <AccordionGroup
            array={accordionArray}
            iconAccordion={iconAccordion}
            iconCheckBoxAccordion={iconCheckBoxAccordion}
            iconCheckBoxItemAccordion={iconCheckBoxItemAccordion}
          />
          <ListExpander icon={iconAccordion} text="Все категории" colorText="green" />
        </section>
        <section>
          <h3 className={styles.subTitle}>Пол автора</h3>
          <div className={styles.radioGroup}>
            <OptionList<typeRadioArray, IRadioItemUI>
              array={GenderRadioArray}
              component={RadioItemUI}
              mapProps={item => ({
                title: item.title,
                value: item.value,
                name: item.name,
              })}
              getKey={item => item.value}
            />
          </div>
        </section>
        <section className={styles.citySection}>
          <h3 className={styles.subTitle}>Город</h3>
          <CityGroupUI array={cityArray} />
          <ListExpander icon={iconAccordion} text="Все города" colorText="green" />
        </section>
      </div>
    </>
  );
};

export default FilterUI;
