import React, { useRef } from 'react';
import AvatarUI from '../../avatar/Avatar'; 
import Icon from '../../icon/Icon';
import type { AvatarUploadProps } from './types';
import styles from './AvatarUpload.module.css';

const SIZE_MAPPING = {
  sm: 'small' as const,    
  lg: 'large' as const    
} as const;

const AvatarUpload: React.FC<AvatarUploadProps> = ({
  avatarUrl,
  onChange,
  size = 'lg',
  name = 'Пользователь',
  loading = false,
  className = '',
  error,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const avatarSize = SIZE_MAPPING[size];

  const handleButtonClick = () => {
    if (fileInputRef.current && !loading) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    
    if (onChange && file) {
      onChange(file);
    }
    
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const buttonIcon = avatarUrl ? 'gallery-edit' : 'plus-circle';
  const buttonAriaLabel = avatarUrl 
    ? `${name} - изменить аватар` 
    : `${name} - добавить аватар`;
  const iconSize = size === 'sm' ? 'sm' : 'md';
  const iconColor = size === 'sm' ? 'white' : 'black';

  const showUserIcon = !avatarUrl && size === 'sm';

  return (
    <div className={`${styles.avatarUpload} ${styles[`avatarUpload_${size}`]} ${className}`.trim()}>
      <div style={{ position: 'relative', display: 'inline-block' }}>
        {showUserIcon ? (
          <div className={styles.avatarPlaceholder}>
            <Icon name="user-circle" size={54} color="#000000" />
          </div>
        ) : (
          <AvatarUI src={avatarUrl} alt={name} size={avatarSize} />
        )}
        
        <button
          type="button"
          onClick={handleButtonClick}
          className={`${styles.uploadButton} ${styles[`uploadButton_${size}`]}`}
          disabled={loading}
          aria-label={buttonAriaLabel}
        >
          <Icon name={buttonIcon} size={iconSize} color={iconColor} />
        </button>
      </div>
      
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className={styles.fileInput}
        onChange={handleFileChange}
        aria-label="Выберите файл для загрузки аватара"
        disabled={loading}
      />
      
      {error && (
        <div className={styles.error} role="alert">
          {error}
        </div>
      )}
    </div>
  );
};

export default AvatarUpload;