export interface HeaderUnauthProps {
    onLogoClick?: () => void;
    onSkillSelect?: (value: string) => void;
    onSearch?: (value: string) => void;
    onThemeToggle?: () => void;
    onLogin?: () => void;
    onRegister?: () => void;

    searchValue?: string;
    selectedSkill?: string;

    className?: string;
}

export interface HeaderUnauthFilteredProps {
    onLogoClick?: () => void;
    onSkillSelect?: (value: string) => void;
    onThemeToggle?: () => void;
    onLogin?: () => void;
    onRegister?: () => void;

    selectedSkill?: string;

    className?: string;
}

export interface HeaderAuthProps {
    onLogoClick?: () => void;
    onSkillSelect?: (value: string) => void;
    onSearch?: (value: string) => void;
    onThemeToggle?: () => void;
    onNotifications?: () => void; 
    onLikes?: () => void;       
    onProfile?: () => void;      

    user: {
        name: string;
        avatar?: string;
    };

    searchValue?: string;
    selectedSkill?: string;
    className?: string;
}

export interface HeaderFormProps {
    onLogoClick?: () => void;
    onClose?: () => void;
    className?: string;
}