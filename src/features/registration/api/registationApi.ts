import { userApi } from '@/entities/User/api/UserApi';
import { RegistrationData, RegistrationResponse } from '../model/types';
import { fileToBase64 } from '../lib/imageUtils';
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
    
    // 2. Конвертируем avatar в base64 строку, если есть
    let avatarBase64 = '';
    if (data.step2.avatar) {
      try {
        avatarBase64 = await fileToBase64(data.step2.avatar);
      } catch (error) {
        console.error('Error converting avatar to base64:', error);
        throw new Error('Ошибка при обработке аватара');
      }
    }
    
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
    for (const skillId of data.step2.wantToLearn) {
      const subcategoryId = Number(skillId);
      if (!isNaN(subcategoryId)) {
        const wantToLearnSkill: Skill = {
          id: userId * 10000 + skillCounter++,
          title: '',
          description: '',
          images: [],
          wantToLearnSubcategoryId: subcategoryId,
          authorId: userId,
          likesCount: 0,
          createdAt: now,
        };
        await skillStorage.create(wantToLearnSkill);
      }
    }
    
    // 8. Создание навыков "Могу научить"
    for (const skillId of data.step3.canTeach) {
      const subcategoryId = Number(skillId);
      if (!isNaN(subcategoryId)) {
        const canTeachSkill: Skill = {
          id: userId * 10000 + skillCounter++,
          title: '',
          description: '',
          images: [],
          canTeachSubcategoryId: subcategoryId,
          authorId: userId,
          likesCount: 0,
          createdAt: now,
        };
        await skillStorage.create(canTeachSkill);
      }
    }
    
    return { userId };
  },
  
  // Проверка существования email
  async checkEmailExists(email: string): Promise<boolean> {
    const users = await userApi.getAll();
    return users.some(user => user.email === email);
  }
};