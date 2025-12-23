import * as RadioGroup from '@radix-ui/react-radio-group';
import styles from './styles.module.css';
import RadioItemUI from './Radio-itemUI/radioItemUI';
import { typeArray } from '../../../../data/data';

interface IRadioComponentUI {
  array: typeArray,
}

const RadioComponentUI = ({ array }: IRadioComponentUI) => {
  return (
    <RadioGroup.Root
      className={styles.radioGroup}
    >
      {array.map((item, index) =>
        <RadioItemUI
          key={index}
          title={item.title}
          value={item.value}
          name={item.name} />)}
    </RadioGroup.Root>
  );
}

export default RadioComponentUI