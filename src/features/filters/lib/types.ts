import { User } from '@/entities/User/model';
import { ISelectedFilter } from '@/widgets/FiltersPanel/types';

export interface IApplyFilters {
  users: User[];
  selectFilter: ISelectedFilter;
}
