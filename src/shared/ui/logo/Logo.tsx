import {FC} from 'react';
import styles from './logo.module.css';
import { Link } from 'react-router-dom';
import type { LogoProps } from './type';
import LogoIcon from '@/shared/assets/images/logo-icon.svg';

const isExternalHref = (href: string) => /^https?:\/\//i.test(href);

const Logo: FC<LogoProps> = ({ 
    showText = true, 
    href,
    onClick, 
    className, 
    size = 'm',
    text = 'SkillSwap'
}) => {

    const rootClassName = [
    styles.root,
    styles[`size_${size}`],
    className,
  ]
    .filter(Boolean)
    .join(' ');

    const textNode = showText ? (
    <span className={styles.text}>{text}</span>
    ) : (
    <span className={styles.srOnly}>{text}</span>
    );

    const content = (<>
    <LogoIcon className={styles.icon} aria-hidden={showText} focusable="false"/> 
    {textNode}
    </>);

    if (href) {
        // Внешняя ссылка
        if (isExternalHref(href)) {
        return (
            <a href={href} className={rootClassName} aria-label="SkillSwap - перейти на главную">
            {content}
            </a>
        );
        }

        // Внутренняя навигация в SPA
        return (
        <Link to={href} className={rootClassName} aria-label="SkillSwap - перейти на главную">
            {content}
        </Link>
        );
    }

    // Если href нет, но есть onClick
    if (onClick) {
        return (
        <button type="button" className={rootClassName} onClick={onClick} aria-label="SkillSwap - перейти на главную">
            {content}
        </button>
        );
    }
    
    return <div className={rootClassName} >{content}</div>
};

export default Logo;