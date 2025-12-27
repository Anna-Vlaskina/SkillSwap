export type UserMetaSize = 'sm'

export interface UserMetaProps {
  city: string;
  age: number;
  size?: UserMetaSize
  className?: string;
  separator?: string;
}
