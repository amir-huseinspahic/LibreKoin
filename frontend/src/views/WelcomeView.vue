<script setup lang="ts">
import { onMounted, ref } from 'vue';

import router from '@/router';
import { useI18n } from 'vue-i18n';
import { toast } from 'vue-sonner';

import { useExpensesStore } from '@/stores/expenses';
import { useUserStore } from '@/stores/user';

import { Button } from '@/components/ui/button';

import AppSettingsBlock from '@/components/settings/blocks/AppSettingsBlock.vue';
import FinancialSettingsBlock from '@/components/settings/blocks/FinancialSettingsBlock.vue';
import FormatSettingsBlock from '@/components/settings/blocks/FormatSettingsBlock.vue';

const expensesStore = useExpensesStore();
const userStore = useUserStore();

const { t } = useI18n();
const budgetDraft = ref<number | undefined>(undefined);

onMounted(() => {
    if (userStore.seenWelcomeSetup) router.push({ name: 'home' });
});

const handleSaveSettings = () => {
    userStore.seenWelcomeSetup = true;
    expensesStore.currentUserBudget = budgetDraft.value ?? null;
    router.push({ name: 'home' });
};
</script>

<template>
    <div class="min-h-dvh text-foreground flex flex-col justify-center p-4 sm:p-6 selection:bg-primary/20">
        <div class="text-center pb-4 space-y-1">
            <h1 class="text-4xl font-extrabold tracking-tight">{{ t('welcome.title') }}</h1>
            <p class="text-sm text-muted-foreground max-w-xs mx-auto">
                {{ t('welcome.desc') }}
            </p>
        </div>

        <div class="max-w-md w-full mx-auto space-y-6 my-5">
            <AppSettingsBlock />
            <FinancialSettingsBlock budgetInputID="welcomeBudget" v-model:budget="budgetDraft" />
            <FormatSettingsBlock />

            <RouterLink :to="{ name: 'home' }" class="mt-4">
                <Button @click="handleSaveSettings()" class="w-full">{{ t('welcome.button') }}</Button>
            </RouterLink>
        </div>
    </div>
</template>
