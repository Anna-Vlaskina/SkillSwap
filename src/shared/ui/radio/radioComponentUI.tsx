import { typeArray } from '../filter/filter';
import { RadioItemUI } from './radio-item/Radio';
import styles from './styles.module.css';

interface IRadioComponentUI {
  array: typeArray;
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
