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
import { AccordionGroup } from '@/widgets/Filters/AccordionGroup/accordionGroup';
import { CityGroupUI } from '@/widgets/Filters/cityGroup';
import { Heading } from '@/shared/ui/heading/Heading';
import { TLearnRadio, TGenderRadio } from '@/features/filters/hooks/useFilters/types';

interface IFilterUI {
  filter?: { city: string[]; skills: string[]; learnValue: TLearnRadio; genderValue: TGenderRadio };
  onLearnChange?: (value: TLearnRadio) => void;
  onGenderChange?: (value: TGenderRadio) => void;
  onSkillsChange?: (label: string, checked: boolean) => void;
  onCityChange?: (label: string, checked: boolean) => void;
  showAllCategories?: boolean;
  toogleShowAll?: () => void;
  showAllCities?: boolean;
  toggleShowAllCities?: () => void;
}

const FilterUI = ({
  onLearnChange,
  onGenderChange,
  onSkillsChange,
  onCityChange,
  showAllCategories,
  toogleShowAll,
  showAllCities,
  toggleShowAllCities,
}: IFilterUI) => {
  return (
    <>
      <Heading fontWeight="medium" level={2} className={styles.title}>
        Фильтры
      </Heading>
      <div className={styles.container}>
        <div className={styles.radioGroup}>
          <OptionList<typeRadioArray, typeRadioArray>
            array={LearnRadioArray}
            component={RadioItemUI}
            mapProps={item => ({
              title: item.title,
              value: item.value,
              name: item.name,
              onChange: onLearnChange,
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
            onSkillsChange={onSkillsChange}
            showAll={showAllCategories}
          />
          <ListExpander
            icon={iconAccordion}
            text="Все категории"
            colorText="green"
            onClick={toogleShowAll}
          />
        </section>
        <section>
          <h3 className={styles.subTitle}>Пол автора</h3>
          <div className={styles.radioGroup}>
            <OptionList<typeRadioArray, typeRadioArray>
              array={GenderRadioArray}
              component={RadioItemUI}
              mapProps={item => ({
                title: item.title,
                value: item.value,
                name: item.name,
                onChange: onGenderChange,
              })}
              getKey={item => item.value}
            />
          </div>
        </section>
        <section className={styles.citySection}>
          <h3 className={styles.subTitle}>Город</h3>
          <CityGroupUI array={cityArray} onCityChange={onCityChange} showAll={showAllCities} />
          <ListExpander
            icon={iconAccordion}
            text="Все города"
            colorText="green"
            onClick={toggleShowAllCities}
          />
        </section>
      </div>
    </>
  );
};

export default FilterUI;
