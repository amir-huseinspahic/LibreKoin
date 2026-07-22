<script setup lang="ts">
import { computed } from 'vue';

import { LockIcon } from '@lucide/vue';
import { useI18n } from 'vue-i18n';

import { useExpensesStore } from '@/stores/expenses';

import { formatExpense } from '@/lib/utils';

import { Card, CardContent, CardHeader } from '@/components/ui/card';

const expensesStore = useExpensesStore();
const { t } = useI18n();

const totalSpentDisplay = computed((): number => {
    const limit = expensesStore.budgetContext.limit;
    if (limit === null) return 0;

    const remaining = expensesStore.remainingBudget ?? 0;
    return Number((limit - remaining).toFixed(2));
});

const budgetProgressPercentage = computed((): number => {
    const limit = expensesStore.budgetContext.limit;
    if (!limit || limit === 0) return 0;

    return Math.min(Math.max((totalSpentDisplay.value / limit) * 100, 0), 100);
});
</script>

<template>
    <Card class="bg-card/50">
        <CardHeader class="relative">
            <h2 class="text-sm font-semibold tracking-wide text-muted-foreground uppercase">
                {{ t('financial_card.title') }}
            </h2>
            <Transition name="pop">
                <span
                    v-if="expensesStore.budgetContext.isArchived"
                    class="absolute top-0 right-4 rounded-full bg-muted/60 px-2 py-0.5 text-ms font-medium text-muted-foreground border border-inherit"
                >
                    {{ t('archived') }}
                </span>
            </Transition>
        </CardHeader>
        <CardContent class="h-full flex flex-col">
            <div v-if="expensesStore.budgetContext.limit !== null" class="space-y-2 my-auto">
                <div class="flex flex-wrap justify-between">
                    <div>
                        <h1 class="text-xl sm:text-2xl font-bold tracking-tight text-foreground self-end">
                            {{ formatExpense(expensesStore.remainingBudget!, expensesStore.budgetContext.currency) }}
                        </h1>
                        <p class="text-sm text-muted-foreground">
                            {{ t('financial_card.budget_left') }}
                            {{ formatExpense(expensesStore.budgetContext.limit, expensesStore.budgetContext.currency) }}
                        </p>
                    </div>
                    <div>
                        <h2 class="text-sm text-muted-foreground font-medium">{{ t('financial_card.month_total') }}</h2>
                        <p class="text-center">
                            {{ formatExpense(expensesStore.viewedMonthTotal, expensesStore.userCurrency) }}
                        </p>
                    </div>
                </div>
                <div class="relative h-1 w-full overflow-hidden rounded-full bg-secondary/70">
                    <div
                        class="h-full bg-primary transition-all duration-500 ease-out"
                        :style="{ width: `${budgetProgressPercentage}%` }"
                    ></div>
                </div>
            </div>
            <div v-else class="flex flex-wrap items-center justify-between my-auto">
                <h2 class="text-muted-foreground font-medium">{{ t('financial_card.month_total') }}</h2>
                <p class="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mx-2">
                    {{ formatExpense(expensesStore.viewedMonthTotal, expensesStore.userCurrency) }}
                </p>
            </div>
        </CardContent>
    </Card>
</template>
!
