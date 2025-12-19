export interface IAccordionItemUI {
  label: string;
  value: string;
  icon?: React.ReactNode;
  checked: boolean; 
  onChange: (checked: boolean) => void;
}