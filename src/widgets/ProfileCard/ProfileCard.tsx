import React from 'react';
import { UserActionsList } from '@/shared/ui/molecules/UserActionsList';
import { AvatarUpload } from '@/shared/ui/molecules/avatar-upload';
import { Text } from '@/shared/ui/text';
import Input from '@/shared/ui/input/Input';
import { DatePicker } from '@/shared/ui/molecules/date-picker/DatePicker';
import { SelectWithArrowIcon } from '@/shared/ui/molecules/SelectWithArrowIcon';
import { SelectWithSearchAndClear } from '@/shared/ui/molecules/SelectWithSearchAndClear';
import { TextDisplay } from '@/shared/ui/textdisplay';
import { ButtonUI } from '@/shared/ui/button';
import { ProfileCardProps } from '@/widgets/ProfileCard/types';
import styles from '@/widgets/ProfileCard/ProfileCard.module.css';
import { Icon } from '@/shared/ui/icon'; 

// Примеры опций для селектов
const genderOptions = [
  { value: 'male', label: 'Мужской' },
  { value: 'female', label: 'Женский' },
  { value: 'other', label: 'Другой' },
];

// В реальном проекте это должно приходить из API
const cityOptions = [
  { value: 'moscow', label: 'Москва' },
  { value: 'spb', label: 'Санкт-Петербург' },
  { value: 'ekb', label: 'Екатеринбург' },
  { value: 'kazan', label: 'Казань' },
];

export const ProfileCard: React.FC<ProfileCardProps> = ({
  activeActionId,
  onActionSelect,
  formData,
  onChange,
  onSave,
  avatarUrl,
  onAvatarChange,
  className,
  saveButtonDisabled = false,
}) => {
  const handleFieldChange = (field: keyof typeof formData) => (value: unknown) => {
    onChange(field, value);
  };

  const handleAvatarChange = (file: File | null) => {
    if (file && onAvatarChange) {
      onAvatarChange(file);
    }
  };

  // Заглушка для кнопки "Изменить пароль"
  const handleChangePassword = () => {
    console.log('Изменение пароля - заглушка');
  };

  // Обработчик клика на иконку edit
  const handleEditClick = (field: keyof typeof formData) => () => {
    console.log(`Редактирование поля: ${field}`);
    // Можно добавить фокус на поле или другую логику
  };

  return (
    <div className={`${styles.profileCard} ${className || ''}`}>
      {/* Контейнер навигации */}
      <div className={styles.navContainer}>
        <UserActionsList activeId={activeActionId} onSelect={onActionSelect} />
      </div>

      {/* Контейнер формы и аватара */}
      <div className={styles.formContainer}>
        <div className={styles.formLayout}>
          {/* Левая часть: поля формы */}
          <div className={styles.formFields}>
            {/* Почта */}
            <div className={styles.formField}>
              <Text as="span" variant="small" weight="medium" className={styles.fieldLabel}>
                Почта
              </Text>
              <Input
                value={formData.email}
                onChange={handleFieldChange('email')}
                placeholder="email@example.com"
                type="email"
                endIcon={
                  <Icon
                    name="edit"
                    size={20}
                    color="#69735D"
                    onClick={handleEditClick('email')}
                    style={{ cursor: 'pointer' }}
                  />
                }
              />
            </div>

            {/* Текст "Изменить пароль" */}
            <div className={styles.changePassword} onClick={handleChangePassword}>
              Изменить пароль
            </div>

            {/* Имя */}
            <div className={styles.formField}>
              <Text as="span" variant="small" weight="medium" className={styles.fieldLabel}>
                Имя
              </Text>
              <Input
                value={formData.name}
                onChange={handleFieldChange('name')}
                placeholder="Введите ваше имя"
                type="text"
                endIcon={
                  <Icon
                    name="edit"
                    size={20}
                    color="#69735D"
                    onClick={handleEditClick('name')}
                    style={{ cursor: 'pointer' }}
                  />
                }
              />
            </div>

            {/* Дата рождения и Пол в одной строке */}
            <div className={styles.rowFields}>
              {/* Дата рождения - слева */}
              <div className={styles.formField}>
                <Text as="span" variant="small" weight="medium" className={styles.fieldLabel}>
                  Дата рождения
                </Text>
                <DatePicker
                  selected={formData.birthDate}
                  onChange={handleFieldChange('birthDate')}
                  placeholder="дд.мм.гггг"
                />
              </div>

              {/* Пол - справа */}
              <div className={styles.formField}>
                <Text as="span" variant="small" weight="medium" className={styles.fieldLabel}>
                  Пол
                </Text>
                <SelectWithArrowIcon
                  value={formData.gender}
                  options={genderOptions}
                  onChange={handleFieldChange('gender')}
                  placeholder="Выберите пол"
                  className={styles.selectField}
                />
              </div>
            </div>

            {/* Город */}
            <div className={styles.formField}>
              <Text as="span" variant="small" weight="medium" className={styles.fieldLabel}>
                Город
              </Text>
              <SelectWithSearchAndClear
                value={formData.city}
                options={cityOptions}
                onChange={handleFieldChange('city')}
                placeholder="Выберите город"
                className={styles.selectField}
              />
            </div>

            {/* О себе */}
            <div className={styles.formField}>
              <div style={{ position: 'relative' }}>
                <TextDisplay
                  value={formData.about}
                  onChange={handleFieldChange('about')}
                  placeholder="Расскажите о себе..."
                  rows={4}
                  label="О себе"
                />
                <div
                  style={{
                    position: 'absolute',
                    right: '18px',
                    top: '50px',
                    cursor: 'pointer',
                    zIndex: 1,
                  }}
                  onClick={handleEditClick('about')}
                >
                  <Icon name="edit" size={20} color="#69735D" />
                </div>
              </div>
            </div>

            {/* Кнопка сохранения */}
            <div className={styles.saveButton}>
              <ButtonUI
                label="Сохранить"
                variant="filled"
                onClick={onSave}
                fullWidth
                disabled={saveButtonDisabled}
              />
            </div>
          </div>

          {/* Правая часть: аватар */}
          <div className={styles.avatarSection}>
            <AvatarUpload
              avatarUrl={avatarUrl}
              onChange={handleAvatarChange}
              size="lg"
              name={formData.name || 'Пользователь'}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
