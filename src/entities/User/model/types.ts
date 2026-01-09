export interface User {
  id: number;
  email: string;
  name?: string;
  birthDate?: string;
  gender?: string;
  city?: string;
  skillsToLearn?: string[];
  skillsToTeach?: string[];
  description?: string;
  bio?: string;
  status?: 'active' | 'inactive';
  createdAt?: string;
}
