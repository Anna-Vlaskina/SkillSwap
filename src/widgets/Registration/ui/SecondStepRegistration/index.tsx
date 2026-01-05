import React, { useState } from 'react';
import AvatarUpload from '@/shared/ui/molecules/avatar-upload/AvatarUpload';
import Input from '@/shared/ui/input/Input';
import { DatePicker } from '@/shared/ui/molecules/date-picker/DatePicker';
import SelectWithArrowIcon from '@/shared/ui/molecules/SelectWithArrowIcon/SelectWithArrowIcon';
import SelectWithSearchAndClear from '@/shared/ui/molecules/SelectWithSearchAndClear/SelectWithSearchAndClear';
import { CheckBoxUI } from '@/shared/ui/checkbox';
import { ActionButtons } from '@/shared/ui/molecules/action-buttons';
import { Icon } from '@/shared/ui/icon';
import styles from './SecondStepRegistration.module.css';

export interface SecondStepRegistrationProps {
  data: {
    name?: string;
    birthDate?: string;     // Формат: 'YYYY-MM-DD'
    gender?: string;        // 'male' | 'female' | 'not_specified'
    city?: string;          // Значение из mockCities
    wantToLearn?: string[]; // Массив выбранных навыков ['react', 'typescript']
    canTeach?: string[];    // Массив выбранных навыков ['design', 'English']
  };
  onChange: (data: Partial<SecondStepRegistrationProps['data']>) => void;
  //  Кнопки навигации (опционально)
  onBack?: () => void;      // Кнопка "Назад"
  onNext?: () => void;      // Кнопка "Продолжить"
}

// Моковые данные внутри компонента
const mockGenders = [
  { value: 'male', label: 'Мужской' },
  { value: 'female', label: 'Женский' },
  { value: 'not_specified', label: 'Не указан' }
];

const mockCities = [
  { value: 'moscow', label: 'Москва' },
  { value: 'spb', label: 'Санкт-Петербург' },
  { value: 'kazan', label: 'Казань' },
  { value: 'ekb', label: 'Екатеринбург' },
  { value: 'novosibirsk', label: 'Новосибирск' },
  { value: 'nizhny', label: 'Нижний Новгород' },
  { value: 'samara', label: 'Самара' },
  { value: 'rostov', label: 'Ростов-на-Дону' },
];

// Моки для навыков (будут заменены на JSON в следующих задачах)
const mockSkills = [
  { value: 'react', label: 'React' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'design', label: 'Дизайн' },
  { value: 'english', label: 'Английский язык' },
  { value: 'marketing', label: 'Маркетинг' },
  { value: 'cooking', label: 'Кулинария' },
  { value: 'music', label: 'Музыка' },
];

// Иконка для чекбокса
const CheckboxIcon = (
  <Icon name="checkbox-done" size={14} />
);

export const SecondStepRegistration: React.FC<SecondStepRegistrationProps> = ({
  data,
  onChange,
  onBack,
  onNext,
}) => {
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(undefined);

  // Обработчик изменения аватара
  const handleAvatarChange = (file: File | null) => {
    setAvatarFile(file);
    if (file) {
      const url = URL.createObjectURL(file);
      setAvatarUrl(url);
    } else {
      setAvatarUrl(undefined);
    }
  };

  // Обработчик изменения имени
  const handleNameChange = (value: string) => {
    onChange({ ...data, name: value });
  };

  // Обработчик изменения даты рождения
  const handleBirthDateChange = (date: Date | null) => {
    if (date) {
      const formattedDate = date.toISOString().split('T')[0]; // 'YYYY-MM-DD'
      onChange({ ...data, birthDate: formattedDate });
    } else {
      onChange({ ...data, birthDate: undefined });
    }
  };

  // Преобразование строки в Date для DatePicker
  const birthDateValue = data.birthDate 
    ? new Date(data.birthDate + 'T00:00:00')
    : null;

  // Обработчик изменения пола
  const handleGenderChange = (value: string) => {
    onChange({ ...data, gender: value });
  };

  // Обработчик изменения города
  const handleCityChange = (value: string) => {
    onChange({ ...data, city: value });
  };

  // Обработчик изменения навыков для изучения
  const handleWantToLearnChange = (skillValue: string, checked: boolean) => {
    const currentSkills = data.wantToLearn || [];
    const newSkills = checked
      ? [...currentSkills, skillValue]
      : currentSkills.filter(s => s !== skillValue);
    onChange({ ...data, wantToLearn: newSkills });
  };

  // Обработчик изменения навыков для преподавания
  const handleCanTeachChange = (skillValue: string, checked: boolean) => {
    const currentSkills = data.canTeach || [];
    const newSkills = checked
      ? [...currentSkills, skillValue]
      : currentSkills.filter(s => s !== skillValue);
    onChange({ ...data, canTeach: newSkills });
  };

  return (
    <div className={styles.container}>
      {/* Аватар */}
      <div className={styles.avatarSection}>
        <AvatarUpload
          avatarUrl={avatarUrl}
          onChange={handleAvatarChange}
          size="lg"
          name={data.name || 'Пользователь'}
        />
      </div>

      {/* Имя */}
      <div className={styles.formField}>
        <label className={styles.label}>Имя</label>
        <Input
          type="text"
          placeholder="Введите ваше имя"
          value={data.name || ''}
          onChange={handleNameChange}
          fullWidth
        />
      </div>

      {/* Дата рождения и Пол в одной строке */}
      <div className={styles.row}>
        <div className={styles.formField}>
          <label className={styles.label}>Дата рождения</label>
          <DatePicker
            selected={birthDateValue}
            onChange={handleBirthDateChange}
            placeholder="дд.мм.гггг"
            maxDate={new Date()} // Максимальная дата = сегодня
          />
        </div>

        <div className={styles.formField}>
          <label className={styles.label}>Пол</label>
          <SelectWithArrowIcon
            value={data.gender || ''}
            options={mockGenders}
            onChange={handleGenderChange}
            placeholder="Не указан"
          />
        </div>
      </div>

      {/* Город */}
      <div className={styles.formField}>
        <label className={styles.label}>Город</label>
        <SelectWithSearchAndClear
          value={data.city || ''}
          options={mockCities}
          onChange={handleCityChange}
          placeholder="Не указан"
        />
      </div>

      {/* Навыки для изучения */}
      <div className={styles.skillsSection}>
        <label className={styles.skillsLabel}>Чему хочу научиться</label>
        <div className={styles.checkboxGroup}>
          {mockSkills.map((skill) => (
            <div key={skill.value} className={styles.checkboxItem}>
              <CheckBoxUI
                id={`want-to-learn-${skill.value}`}
                checked={(data.wantToLearn || []).includes(skill.value)}
                onChange={(checked) => handleWantToLearnChange(skill.value, checked)}
                icon={CheckboxIcon}
              />
              <label 
                htmlFor={`want-to-learn-${skill.value}`} 
                className={styles.checkboxLabel}
              >
                {skill.label}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Навыки для преподавания */}
      <div className={styles.skillsSection}>
        <label className={styles.skillsLabel}>Чему могу научить</label>
        <div className={styles.checkboxGroup}>
          {mockSkills.map((skill) => (
            <div key={skill.value} className={styles.checkboxItem}>
              <CheckBoxUI
                id={`can-teach-${skill.value}`}
                checked={(data.canTeach || []).includes(skill.value)}
                onChange={(checked) => handleCanTeachChange(skill.value, checked)}
                icon={CheckboxIcon}
              />
              <label 
                htmlFor={`can-teach-${skill.value}`} 
                className={styles.checkboxLabel}
              >
                {skill.label}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Кнопки навигации */}
      {(onBack || onNext) && (
        <ActionButtons
          leftButton={{
            label: 'Назад',
            onClick: onBack || (() => {}),
            variant: 'outlined',
            fullWidth: true,
          }}
          rightButton={{
            label: 'Продолжить',
            onClick: onNext || (() => {}),
            variant: 'filled',
            fullWidth: true,
          }}
          layout="horizontal"
          gap="md"
          align="stretch"
          justify="space-between"
        />
      )}
    </div>
  );
};

