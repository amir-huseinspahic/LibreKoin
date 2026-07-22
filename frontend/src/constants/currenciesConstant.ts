import { Currency } from '@/types';

export const CURRENCY_OPTIONS: Currency[] = [
    {
        code: 'BAM',
        label: 'currencies.bam',
        symbol: 'KM',
        symbolOnLeft: false,
        flag: '🇧🇦',
    },
    {
        code: 'RSD',
        label: 'currencies.rsd',
        symbol: 'DIN',
        symbolOnLeft: false,
        flag: '🇷🇸',
    },
    {
        code: 'EUR',
        label: 'currencies.eur',
        symbol: '€',
        symbolOnLeft: false,
        flag: '🇪🇺',
    },
    {
        code: 'GBP',
        label: 'currencies.gbp',
        symbol: '£',
        symbolOnLeft: true,
        flag: '🇬🇧',
    },
    {
        code: 'CHF',
        label: 'currencies.chf',
        symbol: 'Fr',
        symbolOnLeft: false,
        flag: '🇨🇭',
    },
    {
        code: 'USD',
        label: 'currencies.usd',
        symbol: '$',
        symbolOnLeft: true,
        flag: '🇺🇸',
    },
    {
        code: 'CAD',
        label: 'currencies.cad',
        symbol: 'C$',
        symbolOnLeft: true,
        flag: '🇨🇦',
    },
    {
        code: 'AUD',
        label: 'currencies.aud',
        symbol: 'A$',
        symbolOnLeft: true,
        flag: '🇦🇺',
    },
    {
        code: 'SAR',
        label: 'currencies.sar',
        symbol: '﷼',
        symbolOnLeft: false,
        flag: '🇸🇦',
    },
] as const;
