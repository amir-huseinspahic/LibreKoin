import { CURRENCY_OPTIONS } from '@/constants';
import type { ClassValue } from 'clsx';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

import { useUserStore } from '@/stores/user';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export const formatExpense = (value: number | string, currencyCode: string) => {
    const info = CURRENCY_OPTIONS.find((c) => c.code === currencyCode);
    const symbol = info?.symbol || currencyCode;
    const onLeft = info?.symbolOnLeft ?? true;
    return onLeft ? `${symbol}${value}` : `${value} ${symbol}`;
};

function parseDate(dateInput: Date | string | null | undefined): Date | null {
    if (!dateInput) return null;
    const date = new Date(dateInput);
    return isNaN(date.getTime()) ? null : date;
}

export function formatUserDate(dateInput: Date | string | null | undefined): string {
    const date = parseDate(dateInput);
    if (!date) return '';

    const userStore = useUserStore();

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    switch (userStore.dateFormat) {
        case 'dmy':
            return `${day}/${month}/${year}`;
        case 'mdy':
            return `${month}/${day}/${year}`;
        case 'ymd':
        default:
            return `${year}/${month}/${day}`;
    }
}

export function formatUserTime(dateInput: Date | string | null | undefined): string {
    const date = parseDate(dateInput);
    if (!date) return '';

    const userStore = useUserStore();

    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, '0');
    let ampm = '';

    if (userStore.preferTimeFormat12) {
        ampm = hours >= 12 ? ' PM' : ' AM';
        hours = hours % 12 || 12; // Converts 0 to 12
    }

    const hoursStr = String(hours).padStart(2, '0');
    return `${hoursStr}:${minutes}${ampm}`;
}
