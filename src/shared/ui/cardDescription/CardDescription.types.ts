export type TextAlign = 'left' | 'justify';

export interface CardDescriptionProps {
    /** Текст описания (обязательный, если не используется children) */
    description?: string;
    /** Выравнивание текста (по умолчанию: 'justify') */
    align?: TextAlign;
    /** Количество строк перед обрезанием (по умолчанию: 3) */
    maxLines?: number;
    /** Дополнительные CSS-классы (опционально) */
    className?: string;
    /** Показывать полный текст в title при обрезании */
    showTooltip?: boolean;

    children?: React.ReactNode;
}
