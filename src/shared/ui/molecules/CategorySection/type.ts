import type { IconName } from '../../icon';

export type CategorySectionProps = {
  title: string;
  icon: IconName;
  backgroundColor: string;
  subcategories: string[];
  className?: string;
};
