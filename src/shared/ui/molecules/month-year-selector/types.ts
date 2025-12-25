export interface MonthYearSelectorProps {
    month?: number;
    year?: number;
    onMonthChange: (month: number) => void;
    onYearChange: (year: number) => void;
    className?: string;
}