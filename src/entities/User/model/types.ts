export interface User {
  id: number;
  name: string;
  title: string;
  about: string;
  age: string;
  city: string;
  avatar: string;
  email: string;
  gender: string;
  birthDate: string;
  password: string;
  rating: number;
  reviewsCount: number;
  isLiked: boolean;
  teachSkills: { id: string; name: string }[];
  learnSkills: { id: string; name: string }[];
}
