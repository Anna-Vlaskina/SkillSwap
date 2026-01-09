// Экспорт интерфейсов пропсов (Типы 1, 2, 3, 4)
export type { HeaderUnauthProps } from './Header.types'; // Тип 1
export type { HeaderUnauthFilteredProps } from './Header.types'; // Тип 2
export type { HeaderAuthProps } from './Header.types'; // Тип 3
export type { HeaderFormProps } from './Header.types'; // Тип 4

// Экспорт компонентов
export { HeaderUnauth } from "./HeaderUnauth/HeaderUnauth";
export { HeaderUnauthFiltered } from "./HeaderUnauthFiltered/HeaderUnauthFiltered";
export { HeaderAuth } from "./HeaderAuth/HeaderAuth";
export { HeaderForm } from "./HeaderForm/HeaderForm";