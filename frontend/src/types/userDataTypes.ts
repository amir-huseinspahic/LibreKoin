export type DateFormat = 'ymd' | 'dmy' | 'mdy';
export type DetailsModalView = 'menu' | 'edit' | 'delete';

export interface BudgetSnapshot {
    amount: number;
    currency: string;
}

export interface BudgetListItem {
    [yearMonth: string]: number;
}
