import { FC, useMemo } from 'react';
import Input from '@/shared/ui/input/Input';
import SelectWithCheckboxes from '@/shared/ui/molecules/select-with-checkboxes';
import { TextDisplay } from '@/shared/ui/textdisplay';
import { FileUpload } from '@/shared/ui/fileupload';
import { ActionButtons } from '@/shared/ui/molecules/action-buttons';

import styles from './ThirdStepRegistration.module.css';

const mockCategories = [
    { value: 'programming', label: 'Программирование' },
    { value: 'design', label: 'Дизайн' },
    { value: 'languages', label: 'Языки' },
    { value: 'music', label: 'Музыка' },
    { value: 'sports', label: 'Спорт' },
];

const mockSubcategories: Record<string, { value: string; label: string }[]> = {
    programming: [
        { value: 'frontend', label: 'Frontend разработка' },
        { value: 'backend', label: 'Backend разработка' },
        { value: 'mobile', label: 'Мобильная разработка' },
    ],
    design: [
        { value: 'ui', label: 'UI дизайн' },
        { value: 'ux', label: 'UX дизайн' },
        { value: 'graphic', label: 'Графический дизайн' },
    ],
    languages: [
        { value: 'english', label: 'Английский язык' },
        { value: 'spanish', label: 'Испанский язык' },
        { value: 'german', label: 'Немецкий язык' },
    ],
    music: [
        { value: 'guitar', label: 'Гитара' },
        { value: 'piano', label: 'Фортепиано' },
        { value: 'vocal', label: 'Вокал' },
    ],
    sports: [
        { value: 'yoga', label: 'Йога' },
        { value: 'fitness', label: 'Фитнес' },
        { value: 'running', label: 'Бег' },
    ],
};

export interface ThirdStepRegistrationProps {
    data: {
        skillName?: string;
        category?: string;
        subcategory?: string;
        description?: string;
        image?: string;
    };
    onChange: (data: Partial<ThirdStepRegistrationProps['data']>) => void;
    onBack?: () => void;
    onSubmit?: () => void;
}

export const ThirdStepRegistration: FC<ThirdStepRegistrationProps> = ({
    data,
    onChange,
    onBack,
    onSubmit,
}) => {
    // Зависимость подкатегорий от выбранной категории
    const currentSubcategories = useMemo(() => {
        if (data.category && data.category in mockSubcategories) {
            return mockSubcategories[data.category];
        }
        return [];
    }, [data.category]);

    return (
        <div className={styles.container}>
            <div className={styles.field}>
                <label className={styles.label}>Название навыка</label>
                <Input
                    placeholder="Введите название вашего навыка"
                    value={data.skillName || ''}
                    onChange={(val) => onChange({ skillName: val })}
                    fullWidth
                />
            </div>

            <div className={styles.field}>
                <SelectWithCheckboxes
                    label="Категория навыка"
                    placeholder="Выберите категорию навыка"
                    options={mockCategories}
                    selectedValues={data.category ? [data.category] : []}
                    onChange={(values) => {
                        const newVal = values[values.length - 1];
                        onChange({ category: newVal, subcategory: '' });
                    }}
                />
            </div>

            <div className={styles.field}>
                <SelectWithCheckboxes
                    label="Подкатегория навыка"
                    placeholder="Выберите подкатегорию навыка"
                    options={currentSubcategories}
                    selectedValues={data.subcategory ? [data.subcategory] : []}
                    disabled={!data.category} // Дизейблится, пока не выбрана категория
                    onChange={(values) => onChange({ subcategory: values[values.length - 1] })}
                />
            </div>

            <div className={styles.field}>
                <TextDisplay
                    label="Описание"
                    placeholder="Коротко опишите, чему можете научить"
                    value={data.description || ''}
                    onChange={(val: string) => onChange({ description: val })}
                />
            </div>

            <div className={styles.field}>
                <FileUpload
                    label="Изображение"
                    placeholder="Перетащите или выберите изображения навыка"
                    onFilesSelect={(files) => {
                        if (files && files.length > 0) {
                            const imageUrl = URL.createObjectURL(files[0]);
                            onChange({ image: imageUrl });
                        }
                    }}
                />
            </div>

            {(onBack || onSubmit) && (
                <div className={styles.actions}>
                    <ActionButtons 
                        leftButton={{
                            label: 'Назад',
                            onClick: onBack || (() => {}),
                            variant: 'outlined',
                            minWidth: '160px',
                            disabled: !onBack
                        }}
                        rightButton={{
                            label: 'Продолжить',
                            onClick: onSubmit || (() => {}),
                            variant: 'outlined',
                            minWidth: '160px',
                            disabled: !onSubmit
                        }}
                    />
                </div>
            )}
        </div>
    );
};