import { RadioItemUI } from '@/shared/ui/radio/Radio';
import styles from './styles.module.css';
import { typeRadioArray } from '@/features/filter/data/_data';

interface IRadioComponentUI {
  array: typeRadioArray;
}

const RadioComponentUI = ({ array }: IRadioComponentUI) => {
  return (
    <div className={styles.radioGroup}>
      {array.map((item, index) => (
        <RadioItemUI
          key={index}
          title={item.title}
          value={item.value}
          name={item.name}
        />
      ))}
    </div>
  );
};

export default RadioComponentUI;
