import { userApi } from '@/entities/User/api/UserApi';
import { RegistrationData, RegistrationResponse } from '../model/types';
import { skillStorage } from '../lib/skillStorage';
import type { User } from '@/entities/User/model/types';
import type { Skill } from '@/entities/Skill/model/types';

/**
 * Вычисляет возраст из даты рождения
 */
const calculateAge = (birthDate: string): string => {
  const today = new Date();
  const birth = new Date(birthDate);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  
  return age.toString();
};

export const registrationApi = {
  // Регистрация пользователя
  async register(data: RegistrationData): Promise<RegistrationResponse> {
    // 1. Проверка email через entities/user
    const allUsers = await userApi.getAll();
    const emailExists = allUsers.some(user => user.email === data.step1.email);
    
    if (emailExists) {
      throw new Error('Email уже занят');
    }
    
    // 2. avatarBase64 уже подготовлен на UI уровне
    const avatarBase64 = data.step2.avatarBase64 || '';
    
    // 3. Вычисляем возраст из даты рождения
    const birthDate = data.step2.birthDate || new Date().toISOString();
    const age = calculateAge(birthDate);
    
    // 4. Валидация и нормализация gender
    const gender = data.step2.gender === 'female' ? 'female' : 'male';
    
    // 5. Создание нового пользователя (без навыков)
    const userId = Date.now();
    const newUser: User = {
      id: userId,
      name: data.step2.name || '',
      avatar: avatarBase64,
      city: data.step2.city || '',
      email: data.step1.email,
      gender: gender,
      birthDate: birthDate,
      age: age,
      about: data.step3.about || '',
      password: data.step1.password,
    };
    
    // 6. Сохранение пользователя
    await userApi.create(newUser);
    
    // 7. Создание навыков "Хочу научиться"
    const now = new Date().toISOString();
    let skillCounter = 0;
    for (const skill of data.step2.wantToLearn) {
      const wantToLearnSkill: Skill = {
        id: userId * 10000 + skillCounter++,
        title: skill.name,
        description: `Хочу научиться: ${skill.name}`,
        images: [],
        wantToLearnSubcategoryId: skill.subcategoryId,
        authorId: userId,
        likesCount: 0,
        createdAt: now,
      };
      await skillStorage.create(wantToLearnSkill);
    }
    
    // 8. Создание навыков "Могу научить"
    for (const skill of data.step3.canTeach) {
      const canTeachSkill: Skill = {
        id: userId * 10000 + skillCounter++,
        title: skill.name,
        description: `Могу научить: ${skill.name}`,
        images: [],
        canTeachSubcategoryId: skill.subcategoryId,
        authorId: userId,
        likesCount: 0,
        createdAt: now,
      };
      await skillStorage.create(canTeachSkill);
    }
    
    return { userId };
  },
  
  // Проверка существования email
  async checkEmailExists(email: string): Promise<boolean> {
    const users = await userApi.getAll();
    return users.some(user => user.email === email);
  }
};