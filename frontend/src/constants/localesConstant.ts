import { Locale } from '@/types';

export const LOCALE_OPTIONS: Locale[] = [
    {
        code: 'bs',
        label: 'locales.bs',
        flag: '🇧🇦',
    },
    {
        code: 'en',
        label: 'locales.en',
        flag: '🇺🇸',
    },
];

export const BOSNIAN_WEEKDAYS: Record<number, string> = {
    1: 'Ponedeljak',
    2: 'Utorak',
    3: 'Srijeda',
    4: 'Četvrtak',
    5: 'Petak',
    6: 'Subota',
    7: 'Nedjelja',
};

export const BOSNIAN_WEEKDAYS_SHORT: Record<string, string> = {
    Sun: 'Ned',
    Mon: 'Pon',
    Tue: 'Uto',
    Wed: 'Sri',
    Thu: 'Čet',
    Fri: 'Pet',
    Sat: 'Sub',
};

export const BOSNIAN_MONTHS: Record<number, string> = {
    1: 'Januar',
    2: 'Februar',
    3: 'Mart',
    4: 'April',
    5: 'Maj',
    6: 'Juni',
    7: 'Juli',
    8: 'Avgust',
    9: 'Septembar',
    10: 'Oktobar',
    11: 'Novembar',
    12: 'Decembar',
};

export const BOSNIAN_MONTHS_SHORT: Record<number, string> = {
    1: 'Jan',
    2: 'Feb',
    3: 'Mar',
    4: 'Apr',
    5: 'Maj',
    6: 'Jun',
    7: 'Jul',
    8: 'Avg',
    9: 'Sep',
    10: 'Okt',
    11: 'Nov',
    12: 'Dec',
};
