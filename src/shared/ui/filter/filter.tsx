import { AccordionGroupUI } from '../accordion/Accordion-groupUI';
// import { CheckBoxComponentUI } from '../checkbox/CheckBoxComponentUI';
import { CityGroupUI } from '../city-group/cityGroup';
import { ListExpander } from '../listExpander/listExpander';
import RadioComponentUI from '../radio/radioComponentUI';
import {
  GenderRadioArray,
  LearnRadioArray,
  accordionArray,
  cityArray,
  // cityArray,
  iconAccordion,
  iconCheckBoxAccordion,
  iconCheckBoxItemAccordion,
} from './_data';
import styles from './filter.module.css';

const FilterUI = () => {
  return (
    <>
      <h2 className={styles.title}>Filter</h2>
      <div className={styles.container}>
        <RadioComponentUI array={LearnRadioArray} />
        <section className={styles.selectWrapper}>
          <h3 className={styles.subTitle}>Навыки</h3>
          <AccordionGroupUI
            array={accordionArray}
            iconAccordion={iconAccordion}
            iconCheckBoxAccordion={iconCheckBoxAccordion}
            iconCheckBoxItemAccordion={iconCheckBoxItemAccordion}
          />
          <ListExpander icon={iconAccordion} text="Все категории" colorText="green" />
        </section>
        <section>
          <h3 className={styles.subTitle}>Пол автора</h3>
          <RadioComponentUI array={GenderRadioArray} />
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
