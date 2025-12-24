import {FC} from 'react';
import styles from './UserName.module.css';
import type { UserNameProps } from './type';

const UserName: FC<UserNameProps> = ({ 
    name,
    size = 'sm',
    color,
    className,
    as = 'p'
}) => {

    const Tag = as;
    const SizeText = size === 'lg' ? styles['size-lg'] : styles['size-sm'];

    const classes = [className, SizeText, styles.root].filter(Boolean).join(' ');

    return (
        <Tag className={classes} style={color ? { color } : undefined} aria-label={`Имя пользователя ${name}`}>
            {name}
        </Tag>
    )
};

export default UserName;