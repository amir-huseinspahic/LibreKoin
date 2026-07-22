<script setup lang="ts">
import { ref, watch } from 'vue';

import { Settings } from 'lucide-vue-next';
import { useI18n } from 'vue-i18n';
import { toast } from 'vue-sonner';

import { useExpensesStore } from '@/stores/expenses';

import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

import ResponsiveModal from '@/components/ResponsiveModal.vue';
import AppSettingsBlock from '@/components/settings/blocks/AppSettingsBlock.vue';
import FinancialSettingsBlock from '@/components/settings/blocks/FinancialSettingsBlock.vue';
import FormatSettingsBlock from '@/components/settings/blocks/FormatSettingsBlock.vue';

const expensesStore = useExpensesStore();
const { t } = useI18n();

const isModalOpen = ref(false);
const budgetDraft = ref<number | undefined>(undefined);

const handleSaveSettings = () => {
    if (budgetDraft.value === null || budgetDraft.value === undefined || budgetDraft.value === 0)
        expensesStore.currentUserBudget = null;
    else expensesStore.currentUserBudget = budgetDraft.value;

    toast.info(t('toast.saved_settings'));

    isModalOpen.value = false;
};

watch(isModalOpen, (isOpen) => {
    if (isOpen) {
        budgetDraft.value = expensesStore.currentUserBudget ?? undefined;
    }
});
</script>

<template>
    <ResponsiveModal v-model:open="isModalOpen">
        <template v-slot:buttonTrigger>
            <Button>
                <Settings />
            </Button>
            <span class="sr-only">{{ t('sr.settings_modal') }}</span>
        </template>

        <template v-slot:modal-title>{{ t('settings') }}</template>

        <template v-slot:default>
            <ScrollArea class="w-full h-100 max-w-sm mx-auto">
                <div class="space-y-6 md:px-4">
                    <AppSettingsBlock :disableThemeMenu="true" />
                    <FinancialSettingsBlock budgetInputID="settingsBudget" v-model:budget="budgetDraft" />
                    <FormatSettingsBlock />
                </div>
            </ScrollArea>
        </template>

        <template v-slot:buttonClose>
            <Button @click="handleSaveSettings()" class="w-full">{{ t('save_changes') }}</Button>
        </template>
    </ResponsiveModal>
</template>
