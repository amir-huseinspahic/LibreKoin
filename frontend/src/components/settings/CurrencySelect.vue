<script setup lang="ts">
import { CURRENCY_OPTIONS } from '@/constants';
import { useI18n } from 'vue-i18n';

import { useExpensesStore } from '@/stores/expenses';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const { t } = useI18n();
const expensesStore = useExpensesStore();
</script>

<template>
    <Select v-model="expensesStore.userCurrency">
        <SelectTrigger>
            <SelectValue :placeholder="expensesStore.userCurrency" />
        </SelectTrigger>
        <SelectContent>
            <SelectItem v-for="currency in CURRENCY_OPTIONS" :key="currency.code" :value="currency.code">
                {{ currency.flag }} {{ currency.symbol }}
            </SelectItem>
        </SelectContent>
    </Select>
</template>
