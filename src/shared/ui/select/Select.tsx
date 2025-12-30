import {useMemo, useRef, useState, FC, useEffect } from 'react';
import styles from './select.module.css';
import type { SelectProps } from './type';

const Select: FC<SelectProps> = ({
  value,
  options,
  placeholder = 'Выберите значение',
  error = false,
  disabled = false,
  onChange,
  className,
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);
    const selectedOption = useMemo( () => options.find(o => o.value === value), [options, value] );
    const text = selectedOption ? selectedOption.label : placeholder;
    
    const handleToggle = () => {
        if (disabled) return
        setIsOpen(prev => !prev);
    };

    const handleClose = (event: PointerEvent) => {
        const root = rootRef.current;
       if (root) {
           const isInside = root.contains(event.target as Node);
           if (!isInside) setIsOpen(false)
       }
    }

    const keyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
        if (disabled) return;
        if (event.key === 'Escape')
           if(isOpen) setIsOpen(false)
        if (event.key === 'Enter'){
            event.preventDefault();
            handleToggle();
        }
        if (event.key === ' '){
            event.preventDefault();
            handleToggle();
        }
    }

    useEffect(() => 
        {if (!isOpen) return
            document.addEventListener('pointerdown', handleClose)
            return () => {document.removeEventListener('pointerdown', handleClose)}
        }, [isOpen])

    return(
    <div ref={rootRef} className={styles.root}>
        <button 
        className={styles.trigger && className} 
        type="button" 
        onClick={handleToggle} 
        disabled={disabled} 
        onKeyDown={keyDown} 
        role="combobox" 
        aria-expanded={isOpen} 
        aria-haspopup="true">
            <span>{text}</span>
            <span className={styles.icon}></span>
        </button>
        {isOpen && (
            <ul className={styles.dropdown}>
                {
                options.map((option) => (<li className={styles.option} key={option.value} onClick={ () => {onChange(option.value); setIsOpen(false)}}>{option.label}</li> ))
                }
            </ul>
        )}
    </div>
    );
};

export default Select;