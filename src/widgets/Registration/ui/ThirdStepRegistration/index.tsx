import { FC, useMemo } from 'react';
import Input from '@/shared/ui/input/Input';
import SelectWithCheckboxes from '@/shared/ui/molecules/select-with-checkboxes';
import { TextDisplay } from '@/shared/ui/textdisplay';
import { FileUpload } from '@/shared/ui/fileupload';
import { ActionButtons } from '@/shared/ui/molecules/action-buttons';
import { fileToBase64 } from '@/features/registration/lib/imageUtils';

import styles from './ThirdStepRegistration.module.css';

const mockCategories = [
    { value: '1', label: 'Программирование' },
    { value: '2', label: 'Дизайн' },
    { value: '3', label: 'Языки' },
    { value: '4', label: 'Музыка' },
    { value: '5', label: 'Спорт' },
];

const mockSubcategories: Record<string, { value: string; label: string }[]> = {
    '1': [
        { value: '101', label: 'Frontend разработка' },
        { value: '102', label: 'Backend разработка' },
        { value: '103', label: 'Мобильная разработка' },
    ],
    '2': [
        { value: '201', label: 'UI дизайн' },
        { value: '202', label: 'UX дизайн' },
        { value: '203', label: 'Графический дизайн' },
    ],
    '3': [
        { value: '301', label: 'Английский язык' },
        { value: '302', label: 'Испанский язык' },
        { value: '303', label: 'Немецкий язык' },
    ],
    '4': [
        { value: '401', label: 'Гитара' },
        { value: '402', label: 'Фортепиано' },
        { value: '403', label: 'Вокал' },
    ],
    '5': [
        { value: '501', label: 'Йога' },
        { value: '502', label: 'Фитнес' },
        { value: '503', label: 'Бег' },
    ],
};

export interface ThirdStepRegistrationProps {
    data: {
        skillName?: string;
        categoryId?: number;
        subcategoryId?: number;
        description?: string;
        image?: string; // objectURL для превью в UI
        imagesBase64?: string; // base64 для сохранения в redux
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
        const key = data.categoryId ? String(data.categoryId) : undefined;
        if (key && key in mockSubcategories) {
            return mockSubcategories[key];
        }
        return [];
    }, [data.categoryId]);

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
                    selectedValues={data.categoryId ? [String(data.categoryId)] : []}
                    onChange={(values) => {
                        const newVal = values[values.length - 1];
                        const categoryId = newVal ? Number(newVal) : undefined;
                        onChange({ categoryId, subcategoryId: undefined });
                    }}
                />
            </div>

            <div className={styles.field}>
                <SelectWithCheckboxes
                    label="Подкатегория навыка"
                    placeholder="Выберите подкатегорию навыка"
                    options={currentSubcategories}
                    selectedValues={data.subcategoryId ? [String(data.subcategoryId)] : []}
                    disabled={!data.categoryId} // Дизейблится, пока не выбрана категория
                    onChange={(values) => {
                        const newVal = values[values.length - 1];
                        const subcategoryId = newVal ? Number(newVal) : undefined;
                        onChange({ subcategoryId });
                    }}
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
                    placeholder="Перетащите или выберите изображения навыка"
                    onFilesSelect={async (files) => {
                        if (files && files.length > 0) {
                            const file = files[0];
                            const imageUrl = URL.createObjectURL(file);
                            const base64 = await fileToBase64(file);
                            onChange({ image: imageUrl, imagesBase64: base64 || undefined });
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
                            minWidth: '200px',
                            disabled: !onBack
                        }}
                        rightButton={{
                            label: 'Продолжить',
                            onClick: onSubmit || (() => {}),
                            variant: 'filled',
                            minWidth: '200px',
                            disabled: !onSubmit
                        }}
                    />
                </div>
            )}
        </div>
    );
};