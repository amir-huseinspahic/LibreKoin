<script setup lang="ts">
import { computed } from 'vue';

import { LockIcon } from '@lucide/vue';
import { useI18n } from 'vue-i18n';

import { useExpensesStore } from '@/stores/expenses';
import { useUserStore } from '@/stores/user';

import { formatExpense, formatUserTime } from '@/lib/utils';

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

import CreateExpenseDialog from '@/components/modals/CreateExpenseDialog.vue';
import DetailsExpenseDialog from '@/components/modals/DetailsExpenseDialog.vue';

const expensesStore = useExpensesStore();
const userStore = useUserStore();
const { t } = useI18n();

const sortLatestExpenseFirst = computed(() => {
    return expensesStore.selectedDayExpenses.toReversed();
});
</script>

<template>
    <Transition
        enter-from-class="opacity-0 translate-y-full"
        leave-to-class="opacity-0 translate-y-full"
        enter-active-class="transition-all duration-300 ease-in-out"
        leave-active-class="transition-all duration-150 ease-in-out"
    >
        <Card v-if="expensesStore.selectedDate" class="bg-card/50">
            <CardHeader class="flex flex-wrap justify-between items-center border-b relative">
                <h2
                    v-if="expensesStore.selectedDayTotal === 0"
                    class="text-sm font-semibold tracking-wide text-muted-foreground uppercase"
                >
                    {{ t('details') }}
                </h2>
                <div v-else class="text-xs font-semibold text-muted-foreground">
                    {{ t('day_expenses_card.total') }}
                    <span class="text-sm font-black text-foreground">
                        {{ formatExpense(expensesStore.selectedDayTotal, expensesStore.userCurrency) }}
                    </span>
                </div>
                <CreateExpenseDialog />
            </CardHeader>

            <ScrollArea class="md:h-40 lg:h-60 xl:h-70">
                <CardContent>
                    <div
                        v-if="userStore.isLocked && expensesStore.selectedDayExpenses.length"
                        class="flex items-center gap-3 border border-amber-500/20 bg-amber-500/5 px-3 py-2 mb-2 -mx-4 text-xs text-amber-600 dark:text-amber-400"
                    >
                        <LockIcon class="size-4 shrink-0" />
                        <p class="leading-normal">
                            {{ t('day_expenses_card.archived_lock') }}
                        </p>
                    </div>

                    <ul
                        v-if="expensesStore.selectedDayExpenses && expensesStore.selectedDayExpenses.length"
                        class="divide-y divide-border"
                    >
                        <li
                            v-for="expense in sortLatestExpenseFirst"
                            :key="expense.id"
                            class="group flex items-center justify-between gap-1 py-4 px-3 hover:bg-muted/40 transition-colors -mx-5 md:mx-2"
                        >
                            <div class="flex flex-col space-y-1 min-w-0">
                                <h1 class="font-medium truncate">
                                    {{ expense.name }}
                                </h1>
                                <p v-if="expense.desc" class="text-xs truncate">
                                    {{ expense.desc }}
                                </p>
                            </div>

                            <div class="flex items-center space-x-4 shrink-0">
                                <div class="flex flex-col items-end space-y-1">
                                    <span class="font-semibold text-sm text-destructive tabular-nums">
                                        {{ formatExpense(expense.amount, expense.currency) }}
                                    </span>
                                    <span class="text-[11px] text-muted-foreground tracking-wide">
                                        {{ formatUserTime(expense.createdAt) }}
                                    </span>
                                </div>

                                <DetailsExpenseDialog :expense-item="expense" />
                            </div>
                        </li>
                    </ul>

                    <div v-else>
                        <p class="text-center">{{ t('day_expenses_card.no_expenses') }}</p>
                    </div>
                </CardContent>
            </ScrollArea>
        </Card>
    </Transition>
</template>
