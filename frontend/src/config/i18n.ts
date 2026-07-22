import { createI18n } from 'vue-i18n'
import en from '../locales/en.json';
import bs from '../locales/bs.json';

const savedLocale = localStorage.getItem('i18nextLng') || 'en'

const i18n = createI18n({
    legacy: false,
    locale: savedLocale,
    fallbackLocale: 'en',
    messages: { en, bs }
});

export default i18n;
