import React, { useState, useMemo, useEffect } from 'react';
import { HeaderAuth } from '@/widgets/Layout/Header';
import { Footer } from '@/widgets/Layout/Footer';
import { ProfileCard, ProfileFormData } from '@/widgets/ProfileCard';
import { User } from '@/entities/User/model/types';
import { UserActionId } from '@/shared/ui/molecules/UserActionsList';
import styles from './UserProfilePage.module.css';

export interface UserProfilePageProps {
  user?: User;
  className?: string;
  onLogoClick?: () => void;
  onSearch?: (value: string) => void;
  onThemeToggle?: () => void;
  onNotifications?: () => void;
  onLikes?: () => void;
  onProfile?: () => void;
  onActionSelect?: (id: UserActionId) => void;
  onSave?: (formData: ProfileFormData) => void;
  onAvatarChange?: (file: File) => void;
  searchValue?: string;
}

const DEFAULT_USER: User = {
  id: 0,
  name: 'Гость',
  avatar: '',
  city: '',
  email: '',
  gender: 'male',
  birthDate: '',
  age: '',
  about: '',
  password: '',
};

export const UserProfilePage: React.FC<UserProfilePageProps> = ({
  user,
  className,
  onLogoClick,
  onSearch,
  onThemeToggle,
  onNotifications,
  onLikes,
  onProfile,
  onActionSelect,
  onSave,
  onAvatarChange,
  searchValue,
}) => {
  const activeUser = user ?? DEFAULT_USER;
  // Преобразование данных пользователя в формат ProfileFormData
  const initialFormData: ProfileFormData = useMemo(() => {
    return {
      name: activeUser.name || '',
      email: activeUser.email || '',
      birthDate: activeUser.birthDate ? new Date(activeUser.birthDate) : null,
      gender: activeUser.gender || '',
      city: activeUser.city || '',
      about: activeUser.about || '',
    };
  }, [activeUser]);

  const [formData, setFormData] = useState<ProfileFormData>(initialFormData);
  const [activeActionId, setActiveActionId] = useState<UserActionId>('profile');

  // Синхронизация formData с user при изменении user
  useEffect(() => {
    setFormData({
      name: activeUser.name || '',
      email: activeUser.email || '',
      birthDate: activeUser.birthDate ? new Date(activeUser.birthDate) : null,
      gender: activeUser.gender || '',
      city: activeUser.city || '',
      about: activeUser.about || '',
    });
  }, [activeUser]);

  const handleFieldChange = (field: keyof ProfileFormData, value: unknown) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleActionSelect = (id: UserActionId) => {
    setActiveActionId(id);
    if (onActionSelect) {
      onActionSelect(id);
    }
  };

  const handleSave = () => {
    if (onSave) {
      onSave(formData);
    }
  };

  // Валидация формы для активации кнопки сохранения
  const isFormValid = useMemo(() => {
    return (
      formData.name.trim() !== '' &&
      formData.email.trim() !== '' &&
      formData.email.includes('@')
    );
  }, [formData]);

  return (
    <div className={`${styles.page} ${className || ''}`}>
      <HeaderAuth
        user={{
          name: activeUser.name,
          avatar: activeUser.avatar,
        }}
        onLogoClick={onLogoClick}
        onSearch={onSearch}
        onThemeToggle={onThemeToggle}
        onNotifications={onNotifications}
        onLikes={onLikes}
        onProfile={onProfile}
        searchValue={searchValue}
      />
      
      <main className={styles.main}>
        <ProfileCard
          activeActionId={activeActionId}
          onActionSelect={handleActionSelect}
          formData={formData}
          onChange={handleFieldChange}
          onSave={handleSave}
          avatarUrl={activeUser.avatar}
          onAvatarChange={onAvatarChange}
          saveButtonDisabled={!isFormValid}
        />
      </main>

      <Footer />
    </div>
  );
};
