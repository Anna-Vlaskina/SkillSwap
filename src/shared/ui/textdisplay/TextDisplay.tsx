import {FC, useId} from 'react';
import styles from './TextDisplay.module.css';
import type { TextDisplayProps } from './type';

const TextDisplay: FC<TextDisplayProps> = ({ 
    value,
    onChange,
    placeholder,
    rows = 3,
    disabled = false,
    label,
    'aria-label': ariaLabel,
    id,
    className,
}) => {

    const uId = useId();
    const textareaId = id ?? `text-display-${uId}`;

    return (
        <div className={`${styles.container}`}>
            {label && (
                <label className={styles.label} htmlFor={textareaId}>
                {label}
                </label>
            )}
            <textarea
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                disabled={disabled}
                id={textareaId}
                rows={rows}
                aria-disabled={disabled ? 'true' : undefined}
                aria-label={label ? undefined : ariaLabel}
                className={` ${styles.textarea} `}
            />
    </div>
    )
};

export default TextDisplay;