import '@/style.css';
import { createApp } from 'vue';
import App from '@/App.vue';
import router from '@/router';
import pinia from '@/config/pinia';
import i18n from '@/config/i18n';
import { polyfillCountryFlagEmojis } from 'country-flag-emoji-polyfill';

polyfillCountryFlagEmojis();

createApp(App).use(pinia).use(router).use(i18n).mount('#app');
