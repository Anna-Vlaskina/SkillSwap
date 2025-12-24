export type UserMetaSize = 'sm'

export interface UserMetaProps {
  city: string;
  ageText: string;
  size?: UserMetaSize
  className?: string;
  separator?: string;
}
