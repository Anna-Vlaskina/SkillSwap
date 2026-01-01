export interface IListItem {
  label: string;
  value: string;
  icon?: React.ReactNode;
  checked: boolean; 
  onChange: (checked: boolean) => void;
}