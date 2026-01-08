export interface UseInfiniteScrollProps<T extends Element = Element> {
    /** Элемент, за которым нужно следить */
    target: React.RefObject<T | null>;
    /** Функция, которая загружает новые данные */
    onLoadMore: () =>void;
    /** Есть ли еще данные для загрузки */
    hasMore: boolean;
    /** Флаг включения/отключения хука */
    enabled?: boolean;
    /** rootMargin для Intersection Observer */
    rootMargin?: string;
    /** threshold для Intersection Observer */
    threshold?: number | number[];
    /** Индикатор загрузки (чтобы не вызывать onLoadMore дважды) */
    isLoading?: boolean;
}
    