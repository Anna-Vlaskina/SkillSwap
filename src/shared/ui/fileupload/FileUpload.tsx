import React, { useRef, useState, ChangeEvent, DragEvent } from 'react';
import { FileUploadProps } from './types';
import styles from './FileUpload.module.css';
import { Icon } from '@/shared/ui/icon';

export const FileUpload: React.FC<FileUploadProps> = (props) => {
  const {
    files = [],
    onFilesSelect,
    onFileRemove,
    accept,
    multiple,
    disabled,
    label,
    placeholder = 'Перетащите или выберите изображения',
    buttonText = 'Выбрать изображения',
    className,
    'aria-label': ariaLabel,
  } = props;

  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (onFilesSelect) {
      onFilesSelect(e.target.files);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    if (disabled) return;
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    if(disabled) return;
    e.preventDefault();
    setIsDragging(false);
    if (onFilesSelect) {
      onFilesSelect(e.dataTransfer.files);
    }
  };

  return (
    <div className={`${styles.container} ${className || ''}`}>
      {label && <label className={styles.label}>{label}</label>}
      
      <div
        className={`
          ${styles.dropzone} 
          ${isDragging ? styles.dragActive : ''} 
          ${disabled ? styles.disabled : ''}
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleButtonClick}
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-label={ariaLabel || placeholder}
        onKeyDown={(e) => e.key === 'Enter' && handleButtonClick()}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          className={styles.hiddenInput}
          aria-hidden="true"
        />
        
        <div className={styles.content}>
          <p className={styles.placeholder}>{placeholder}</p>
          <div className={styles.buttonWrapper}>
             {/* Здесь может быть иконка iconName */}
            <span className={styles.btnLink}>{<Icon name="gallery-add" size={20} />}{buttonText}</span>
          </div>
        </div>
      </div>

      {files.length > 0 && (
        <ul className={styles.fileList}>
          {files.map((file) => (
            <li key={file.id} className={styles.fileItem}>
              <span className={styles.fileName}>{file.name}</span>
              <button
                type="button"
                className={styles.removeBtn}
                onClick={(e) => {
                  e.stopPropagation();
                  onFileRemove?.(file.id);
                }}
                aria-label={`Удалить ${file.name}`}
              >
                &times;
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};