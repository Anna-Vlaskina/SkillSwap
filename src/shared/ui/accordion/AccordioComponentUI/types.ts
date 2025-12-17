export interface IAccordionItem {
  label: string;
  value: string;
}

export interface IAccordionComponentUI {
  array: Array<IAccordionItem>;
  icon?: React.ReactNode;
  checkedItems: Record<string, boolean>;
  onChange: (value: string, checked: boolean) => void;
}