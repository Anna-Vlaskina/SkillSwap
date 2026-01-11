export interface User {
  id: number;
  name: string;
  avatar: string;
  city: string;
  email: string;
  gender: 'male' | 'female';
  birthDate: string;
  age: string;
  about: string;
  password: string;
  skillsToLearn?: string[];
  skillsToTeach?: string[];
}
