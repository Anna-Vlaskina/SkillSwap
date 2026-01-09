import { User } from '@/entities/User/model/types';
import { userApi } from '@/entities/User/api/userApi';
import { RegistrationData } from '../model/types';

export const registrationApi = {
  // Регистрация пользователя
  async register(data: RegistrationData): Promise<User> {
    // 1. Проверка email через entities/user
    const allUsers = await userApi.getAll();
    const emailExists = allUsers.some(user => user.email === data.step1.email);
    
    if (emailExists) {
      throw new Error('Email уже занят');
    }
    
    // 2. Создание нового пользователя
    const newUser: User = {
      id: Date.now(),
      email: data.step1.email,
      name: data.step2.name,
      birthDate: data.step2.birthDate,
      gender: data.step2.gender,
      city: data.step2.city,
      skillsToLearn: data.step2.wantToLearn,
      skillsToTeach: data.step3.canTeach,
      description: data.step3.description,
      status: 'active',
      createdAt: new Date().toISOString()
    };
    
    // 3. Сохранение пользователя
    await userApi.create(newUser);
    
    return newUser;
  },
  
  // Проверка существования email
  async checkEmailExists(email: string): Promise<boolean> {
    const users = await userApi.getAll();
    return users.some(user => user.email === email);
  }
};