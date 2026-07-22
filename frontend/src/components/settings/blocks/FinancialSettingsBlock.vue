<script setup lang="ts">
import { useI18n } from 'vue-i18n';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import CurrencySelect from '@/components/settings/CurrencySelect.vue';
import SettingsBlock from '@/components/settings/blocks/SettingsBlock.vue';

const budgetDraft = defineModel<number | undefined>('budget');
const { t } = useI18n();

defineProps<{
    budgetInputID: string;
    disableCurrencySelect?: boolean;
    disableBudget?: boolean;
}>();
</script>

<template>
    <SettingsBlock :block-title="t('settings_modal.financial_settings')">
        <div v-if="!disableCurrencySelect" class="py-3 flex items-center justify-between gap-4">
            <span class="font-medium text-sm text-muted-foreground">{{ t('settings_modal.currency') }}</span>
            <CurrencySelect />
        </div>
        <form class="py-3 space-y-3">
            <div class="grid grid-cols-2">
                <Label :for="budgetInputID" class="font-medium text-sm">{{ t('settings_modal.budget') }}</Label>
                <Input v-model.number="budgetDraft" :id="budgetInputID" type="number" step="0.01" placeholder="0.00" />
            </div>
            <p class="text-xs text-muted-foreground/80">{{ t('settings_modal.budget_desc') }}</p>
        </form>
    </SettingsBlock>
</template>
