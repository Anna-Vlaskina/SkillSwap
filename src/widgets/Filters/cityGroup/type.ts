export interface ICityGroup<T> {
  array: Array<T>;
  onCityChange?: (value: string, checked: boolean) => void;
  showAll?: boolean;
  selectCity?: string[];
}
