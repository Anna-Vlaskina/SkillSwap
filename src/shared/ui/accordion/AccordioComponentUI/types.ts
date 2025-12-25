export interface ICheckBoxItem {
  label: string;
  value: string;
}

export interface ICheckBoxComponentUI {
  array: Array<ICheckBoxItem>;
  icon?: React.ReactNode;
  checkedItems: Record<string, boolean>;
  onChange: (value: string, checked: boolean) => void;
}