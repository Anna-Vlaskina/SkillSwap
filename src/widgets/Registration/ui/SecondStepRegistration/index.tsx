import React, { useState, useMemo } from 'react';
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
    birthDate?: string;
    gender?: string;
    city?: string;
    wantToLearn?: SkillSelection[];
    avatarBase64?: string;
  };
  errors?: {
    wantToLearn?: string;
  };
  onChange: (data: Partial<SecondStepRegistrationProps['data']>) => void;
  onBack?: () => void;
  onNext?: () => void;
}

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

// Оставляем короткие названия категорий как в исходном коде
const mockCategories = [
  { id: 1, name: 'React' },
  { id: 2, name: 'Дизайн' },
  { id: 3, name: 'Языки' },
  { id: 4, name: 'Маркетинг' },
  { id: 5, name: 'Кулинария' },
  { id: 6, name: 'Музыка' },
];

// Подкатегории с короткими названиями
const mockSubcategories = [
  // Подкатегории для "React" (categoryId: 1)
  { id: 101, categoryId: 1, name: 'Frontend' },
  { id: 102, categoryId: 1, name: 'Backend' },
  
  // Подкатегории для "Дизайн" (categoryId: 2)
  { id: 201, categoryId: 2, name: 'UI/UX' },
  { id: 202, categoryId: 2, name: 'Графика' },
  
  // Подкатегории для "Языки" (categoryId: 3)
  { id: 301, categoryId: 3, name: 'Английский' },
  { id: 302, categoryId: 3, name: 'Испанский' },
  
  // Подкатегории для "Маркетинг" (categoryId: 4)
  { id: 401, categoryId: 4, name: 'SMM' },
  { id: 402, categoryId: 4, name: 'Контент' },
  
  // Подкатегории для "Кулинария" (categoryId: 5)
  { id: 501, categoryId: 5, name: 'Итальянская' },
  { id: 502, categoryId: 5, name: 'Выпечка' },
  
  // Подкатегории для "Музыка" (categoryId: 6)
  { id: 601, categoryId: 6, name: 'Гитара' },
  { id: 602, categoryId: 6, name: 'Фортепиано' },
];

// Создаем mockSkills из подкатегорий
const mockSkills: SkillSelection[] = mockSubcategories.map(sub => ({
  name: sub.name,
  categoryId: sub.categoryId,
  subcategoryId: sub.id
}));

const skillToValue = (s: SkillSelection) => `${s.categoryId}:${s.subcategoryId}`;
const skillsByValue = new Map(mockSkills.map((s) => [skillToValue(s), s] as const));

// Создаем список категорий из mockCategories
const categoryOptions = mockCategories.map(cat => ({
  value: cat.id.toString(),
  label: cat.name
}));

export const SecondStepRegistration: React.FC<SecondStepRegistrationProps> = ({
  data,
  errors,
  onChange,
  onBack,
  onNext,
}) => {
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(undefined);
  
  // Инициализируем selectedCategories из выбранных навыков
  const [selectedCategories, setSelectedCategories] = useState<string[]>(() => {
    return Array.from(new Set(
      (data.wantToLearn || []).map(skill => skill.categoryId.toString())
    ));
  });

  const handleAvatarChange = async (file: File | null) => {
    if (!file) {
      setAvatarUrl(undefined);
      onChange({ ...data, avatarBase64: undefined });
      return;
    }

    const base64 = await fileToBase64(file);
    if (base64) {
      setAvatarUrl(base64);
      onChange({ ...data, avatarBase64: base64 });
    } else {
      setAvatarUrl(undefined);
      onChange({ ...data, avatarBase64: undefined });
    }
  };

  const handleNameChange = (value: string) => {
    onChange({ ...data, name: value });
  };

  const handleBirthDateChange = (date: Date | null) => {
    if (date) {
      const formattedDate = date.toISOString().split('T')[0];
      onChange({ ...data, birthDate: formattedDate });
    } else {
      onChange({ ...data, birthDate: undefined });
    }
  };

  const birthDateValue = data.birthDate 
    ? new Date(data.birthDate + 'T00:00:00')
    : null;

  const handleGenderChange = (value: string) => {
    onChange({ ...data, gender: value });
  };

  const handleCityChange = (value: string) => {
    onChange({ ...data, city: value });
  };

  // Обработчик изменения категории
  const handleCategoryChange = (selectedCatValues: string[]) => {
    // Обновляем состояние сразу
    setSelectedCategories(selectedCatValues);
    
    // Фильтруем выбранные навыки, оставляя только те, чьи категории еще выбраны
    const filteredSkills = (data.wantToLearn || []).filter(skill => 
      selectedCatValues.includes(skill.categoryId.toString())
    );
    
    onChange({ ...data, wantToLearn: filteredSkills });
  };

  // Обработчик изменения подкатегории
  const handleSubcategoryChange = (selectedSubcatValues: string[]) => {
    const selections = selectedSubcatValues
      .map((val) => skillsByValue.get(val))
      .filter(Boolean) as SkillSelection[];
    onChange({ ...data, wantToLearn: selections });
  };

  // Подкатегории только для выбранных категорий
  const availableSubcategories = useMemo(() => {
    if (selectedCategories.length === 0) {
      return [];
    }
    
    return mockSubcategories
      .filter(sub => selectedCategories.includes(sub.categoryId.toString()))
      .map(sub => ({
        value: skillToValue({
          name: sub.name,
          categoryId: sub.categoryId,
          subcategoryId: sub.id
        }),
        label: sub.name
      }));
  }, [selectedCategories]);

  // Значения для подкатегорий, фильтруем только те, чьи категории выбраны
  const selectedSubcategoryValues = useMemo(() => {
    return (data.wantToLearn || [])
      .filter(skill => selectedCategories.includes(skill.categoryId.toString()))
      .map(skillToValue);
  }, [data.wantToLearn, selectedCategories]);

  return (
    <div className={styles.container}>
      <div className={styles.avatarSection}>
        <AvatarUpload
          avatarUrl={avatarUrl}
          onChange={handleAvatarChange}
          size="sm"
          name={data.name || 'Пользователь'}
        />
      </div>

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

      <div className={styles.row}>
        <div className={styles.formField}>
          <label className={styles.label}>Дата рождения</label>
          <DatePicker
            selected={birthDateValue}
            onChange={handleBirthDateChange}
            placeholder="дд.мм.гггг"
            maxDate={new Date()}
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

      <div className={styles.formField}>
        <label className={styles.label}>Город</label>
        <SelectWithSearchAndClear
          value={data.city || ''}
          options={mockCities}
          onChange={handleCityChange}
          placeholder="Не указан"
        />
      </div>

      {/* Категория навыков */}
      <div className={styles.skillsSection}>
        <SelectWithCheckboxes
          label="Категория навыка, которому хотите научиться"
          options={categoryOptions}
          selectedValues={selectedCategories}
          onChange={handleCategoryChange}
          placeholder="Выберите категорию"
          selectAllLabel="Выбрать все"
        />
      </div>

      {/* Подкатегория навыков */}
      <div className={styles.skillsSection}>
        <SelectWithCheckboxes
          label="Подкатегория навыка, которому хотите научиться"
          options={availableSubcategories}
          selectedValues={selectedSubcategoryValues}
          onChange={handleSubcategoryChange}
          placeholder={selectedCategories.length > 0 ? "Выберите подкатегорию" : "Сначала выберите категорию"}
          selectAllLabel="Выбрать все"
          disabled={selectedCategories.length === 0}
        />
      </div>
      {errors?.wantToLearn && (
        <span className={styles.errorMessage}>{errors.wantToLearn}</span>
      )}

      {(onBack || onNext) && (
        <div className={styles.buttonContainer}>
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
              className: styles.primaryAction,
            }}
            layout="horizontal"
            gap="md"
            align="stretch"
            justify="space-between"
          />
        </div>
      )}
    </div>
  );
};