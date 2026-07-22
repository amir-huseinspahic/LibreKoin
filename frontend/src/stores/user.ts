import { computed, ref } from 'vue';

import { DateFormat } from '@/types';
import { defineStore } from 'pinia';

import { useExpensesStore } from '@/stores/expenses';

export const useUserStore = defineStore(
    'userSettings',
    () => {
        const seenWelcomeSetup = ref<boolean>(false);
        const preferTimeFormat12 = ref<boolean>(false);
        const dateFormat = ref<DateFormat>('ymd');
        const allowRetroactiveEdits = ref<boolean>(true);

        const isLocked = computed(() => {
            const expensesStore = useExpensesStore();

            return expensesStore.budgetContext.isArchived && !allowRetroactiveEdits.value;
        });

        return {
            seenWelcomeSetup,
            preferTimeFormat12,
            dateFormat,
            allowRetroactiveEdits,
            isLocked,
        };
    },
    {
        persist: {
            key: 'user-data',
            storage: localStorage,
        },
    },
);
