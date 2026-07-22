<script setup lang="ts">
import { computed } from 'vue';

import { useI18n } from 'vue-i18n';

import { useExpensesStore } from '@/stores/expenses';

import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent } from '@/components/ui/card';

const expensesStore = useExpensesStore();

const { locale } = useI18n();
const currentLocale = computed(() => (locale.value === 'bs' ? 'bs-BA' : 'en-US'));
</script>

<template>
    <Card class="bg-card/50">
        <CardContent class="p-0">
            <Calendar
                v-model="expensesStore.selectedDate as any"
                v-model:placeholder="expensesStore.viewedDate as any"
                :locale="currentLocale"
                fixed-weeks
            />
        </CardContent>
    </Card>
</template>

<style scoped></style>
