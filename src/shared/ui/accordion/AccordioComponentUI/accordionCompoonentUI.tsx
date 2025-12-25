// // AccordionComponentUI — рендерит список элементов аккордеона

// import { CheckBoxItemUI } from '../Accordion-itemUI/accordionItemUI';
// import { ICheckBoxComponentUI } from './types';

// export const CheckBoxComponentUI = ({ array, icon, checkedItems, onChange }: ICheckBoxComponentUI) => {
//   return (
//     <>
//       {array.map((item) => (
//         <CheckBoxItemUI
//           checked={!!checkedItems[item.value]}
//           onChange={(checked) => onChange(item.value, checked)}
//           key={item.value}
//           icon={icon} label={item.label}
//           value={item.value} />
//       ))}
//     </>
//   );
// }