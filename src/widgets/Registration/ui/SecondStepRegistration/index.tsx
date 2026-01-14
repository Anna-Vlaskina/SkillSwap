import React, { useState } from 'react';
import AvatarUpload from '@/shared/ui/molecules/avatar-upload/AvatarUpload';
import Input from '@/shared/ui/input/Input';
import { DatePicker } from '@/shared/ui/molecules/date-picker/DatePicker';
import SelectWithArrowIcon from '@/shared/ui/molecules/SelectWithArrowIcon/SelectWithArrowIcon';
import SelectWithSearchAndClear from '@/shared/ui/molecules/SelectWithSearchAndClear/SelectWithSearchAndClear';
import SelectWithCheckboxes from '@/shared/ui/molecules/select-with-checkboxes';
import { ActionButtons } from '@/shared/ui/molecules/action-buttons';
import type { SkillSelection } from '@/features/registration';
import { fileToBase64 } from '@/features/registration/lib/imageUtils';
import styles from './SecondStepRegistration.module.css';

export interface SecondStepRegistrationProps {
  data: {
    name?: string;
    birthDate?: string;     // Формат: 'YYYY-MM-DD'
    gender?: string;        // 'male' | 'female' | 'not_specified'
    city?: string;          // Значение из mockCities
    wantToLearn?: SkillSelection[]; // Массив выбранных навыков
    avatarBase64?: string;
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
// Важно: UI работает со SkillSelection, а SelectWithCheckboxes принимает string value.
const mockSkills: SkillSelection[] = [
  { name: 'React', categoryId: 1, subcategoryId: 101 },
  { name: 'TypeScript', categoryId: 1, subcategoryId: 102 },
  { name: 'Дизайн', categoryId: 2, subcategoryId: 201 },
  { name: 'Английский язык', categoryId: 3, subcategoryId: 301 },
  { name: 'Маркетинг', categoryId: 4, subcategoryId: 401 },
  { name: 'Кулинария', categoryId: 5, subcategoryId: 501 },
  { name: 'Музыка', categoryId: 6, subcategoryId: 601 },
];

const skillToValue = (s: SkillSelection) => `${s.categoryId}:${s.subcategoryId}`;
const skillsByValue = new Map(mockSkills.map((s) => [skillToValue(s), s] as const));
const skillOptions = mockSkills.map((s) => ({ value: skillToValue(s), label: s.name }));

export const SecondStepRegistration: React.FC<SecondStepRegistrationProps> = ({
  data,
  onChange,
  onBack,
  onNext,
}) => {
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(undefined);

  // Обработчик изменения аватара
  const handleAvatarChange = async (file: File | null) => {
    if (!file) {
      setAvatarUrl(undefined);
      onChange({ ...data, avatarBase64: undefined });
      return;
    }

    // Конвертируем File -> base64 сразу здесь (в redux храним только base64)
    const base64 = await fileToBase64(file);
    if (base64) {
      setAvatarUrl(base64); // AvatarUpload умеет работать с dataURL
      onChange({ ...data, avatarBase64: base64 });
    } else {
      // если не удалось — просто пропускаем
      setAvatarUrl(undefined);
      onChange({ ...data, avatarBase64: undefined });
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
  const handleWantToLearnChange = (selected: string[]) => {
    const selections = selected
      .map((val) => skillsByValue.get(val))
      .filter(Boolean) as SkillSelection[];
    onChange({ ...data, wantToLearn: selections });
  };

  return (
    <div className={styles.container}>
      {/* Аватар */}
      <div className={styles.avatarSection}>
        <AvatarUpload
          avatarUrl={avatarUrl}
          onChange={handleAvatarChange}
          size="sm"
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
        <SelectWithCheckboxes
          label="Категория навыка, которому хотите научиться"
          options={skillOptions}
          selectedValues={(data.wantToLearn || []).map(skillToValue)}
          onChange={handleWantToLearnChange}
          placeholder="Выберите категорию"
          selectAllLabel="Выбрать все"
        />
      </div>

      {/* Навыки для преподавания */}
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

