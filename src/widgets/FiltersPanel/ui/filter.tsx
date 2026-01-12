import { ListExpander } from '@/shared/ui/listExpander';
import styles from './filter.module.css';
import { OptionList } from '@/shared/lib/helpers/optionList';
import { RadioItemUI } from '@/shared/ui/radio';
import { AccordionGroup } from '@/widgets/Filters/AccordionGroup/accordionGroup';
import { CityGroupUI } from '@/widgets/Filters/cityGroup';
import { Heading } from '@/shared/ui/heading/Heading';
import { TLearnRadio, TGenderRadio } from '@/features/filters/hooks/useFilters/types';
import { useFilters } from '@/features/filters/hooks/useFilters';
import {
  iconAccordion,
  iconCheckBoxAccordion,
  iconCheckBoxItemAccordion,
  iconResetFilters,
} from '../mock-data-filter/icon-svg-filter';
import { accordionArray } from '../mock-data-filter/mock-accordion/mock-accordion';
import { cityArray } from '../mock-data-filter/mock-city/mock-city';
import {
  typeRadioArray,
  LearnRadioArray,
  GenderRadioArray,
} from '../mock-data-filter/mock-radio/mock-radio';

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
  counter: number;
  resetFilters?: () => void;
}

export const FilterUI = ({
  filter,
  onLearnChange,
  onGenderChange,
  onSkillsChange,
  onCityChange,
  showAllCategories,
  toogleShowAll,
  showAllCities,
  toggleShowAllCities,
  counter,
  resetFilters,
}: IFilterUI) => {
  const { countSelectedFilters } = useFilters();

  return (
    <section className={styles.filterSection}>
      <div className={styles.filtersHeader} onClick={() => countSelectedFilters()}>
        <Heading fontWeight="medium" level={2} className={styles.title}>
          Фильтры {counter > 0 && `(${counter})`}
        </Heading>
        <ListExpander icon={iconResetFilters} text="Сбросить" colorText="green" onClick={resetFilters} />
      </div>
      <div className={styles.container}>
        <div className={styles.radioGroup}>
          <OptionList<typeRadioArray, typeRadioArray>
            array={LearnRadioArray}
            component={RadioItemUI}
            mapProps={item => ({
              title: item.title,
              value: item.value,
              name: item.name,
              checked: filter?.learnValue === item.value,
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
            skills={filter?.skills || []}
          />
          <ListExpander
            icon={iconAccordion}
            text="Все категории"
            colorText="green"
            onClick={toogleShowAll}
            isOpen={showAllCategories}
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
                checked: filter?.genderValue === item.value,
                onChange: onGenderChange,
              })}
              getKey={item => item.value}
            />
          </div>
        </section>
        <section className={styles.citySection}>
          <h3 className={styles.subTitle}>Город</h3>
          <CityGroupUI array={cityArray} onCityChange={onCityChange} showAll={showAllCities} selectCity={filter?.city} />
          <ListExpander
            icon={iconAccordion}
            text="Все города"
            colorText="green"
            onClick={toggleShowAllCities}
            isOpen={showAllCities}
          />
        </section>
      </div>
    </section>
  );
};