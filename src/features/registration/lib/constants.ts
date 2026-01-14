import type { RegistrationData } from "../model/types";

export const REGISTRATION_STORAGE_KEY = 'registration_user';

export const REGISTRATION_STEPS = {
    STEP_1: 1,
    STEP_2: 2,
    STEP_3: 3,
    MIN: 1,
    MAX: 3
} as const;

export const REGISTRATION_ERRORS = {
    EMAIL_TAKEN: "Почта уже существует",
    PASSWORD_EMPTY: "Пустой пароль",
    NAME_EMPTY: "Пустое имя",
    SKILLS_EMPTY: "Навыки не выбраны",
    UNKNOWN: "Неизвестная ошибка"

} as const;

export const getInitialRegistrationData = (): RegistrationData => {
    return {
        step1: {
            email: '',
            password: '',
            confirmPassword: ''
        },
        step2: {
            name: '',
            wantToLearn: [],
            avatarBase64: undefined,
        },
        step3: {
            canTeach: [],
            imagesBase64: undefined,
        }
    }
};