<script setup lang="ts">
import { ref, watch } from 'vue';

import { CURRENCY_OPTIONS } from '@/constants';
import { DetailsModalView, ExpensesDataItem } from '@/types';
import { MoreHorizontal, ArrowLeft, SquarePen, Trash2 } from '@lucide/vue';
import { useI18n } from 'vue-i18n';
import { toast } from 'vue-sonner';

import { useExpensesStore } from '@/stores/expenses';
import { useUserStore } from '@/stores/user';

import { formatExpense, formatUserDate, formatUserTime } from '@/lib/utils';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

import ResponsiveModal from '@/components/ResponsiveModal.vue';
import DetailsListItem from '@/components/financial/DetailsListItem.vue';

const expensesStore = useExpensesStore();
const userStore = useUserStore();
const { t } = useI18n();

const props = defineProps<{
    expenseItem: ExpensesDataItem;
}>();

const isModalOpen = ref(false);
const currentView = ref<DetailsModalView>('menu');
const expenseItemDraft = ref<ExpensesDataItem>({ ...props.expenseItem });

watch(isModalOpen, (isOpen) => {
    if (isOpen) {
        currentView.value = 'menu';
        expenseItemDraft.value = { ...props.expenseItem };
    }
});

const onSubmitUpdate = () => {
    if (!expensesStore.selectedDate) return;

    expensesStore.updateExpense(expensesStore.selectedDate.toString(), expenseItemDraft.value.id, {
        name: expenseItemDraft.value.name,
        amount: expenseItemDraft.value.amount,
        currency: expenseItemDraft.value.currency,
        desc: expenseItemDraft.value.desc ?? '',
    });

    isModalOpen.value = false;
    toast.success(t('toast.expense_updated'));
};

const onDeleteConfirm = () => {
    if (!expensesStore.selectedDate) return;

    expensesStore.deleteExpense(expensesStore.selectedDate.toString(), props.expenseItem.id);

    isModalOpen.value = false;
    toast.success(t('toast.expense_deleted'));
};
</script>

<template>
    <ResponsiveModal v-model:open="isModalOpen">
        <template v-slot:buttonTrigger>
            <Button variant="outline" size="icon" class="hover:bg-accent transition-colors">
                <MoreHorizontal class="size-5" />
                <span class="sr-only">{{ t('sr.details_expense') }}</span>
            </Button>
        </template>

        <template v-slot:modal-title>
            <Transition name="fade-view" mode="out-in">
                <div :key="currentView" class="flex items-center gap-2 w-full">
                    <Button v-if="currentView !== 'menu'" @click="currentView = 'menu'" variant="ghost" size="icon">
                        <ArrowLeft class="size-6" />
                    </Button>

                    <span v-if="currentView === 'menu'">{{ t('details_expense_modal.titles.details') }}</span>
                    <span v-else-if="currentView === 'edit'">{{ t('details_expense_modal.titles.edit') }}</span>
                    <span v-else-if="currentView === 'delete'">{{ t('details_expense_modal.titles.delete') }}</span>
                </div>
            </Transition>
        </template>

        <template v-slot:default>
            <Transition name="fade-view" mode="out-in">
                <div v-if="currentView === 'menu'" key="menu">
                    <ScrollArea class="h-82.5 md:h-100">
                        <div class="space-y-6 max-w-sm mx-auto md:px-2">
                            <Card class="bg-card/50 py-3">
                                <CardContent class="flex flex-col items-center justify-center space-y-4">
                                    <h1 class="text-ms font-semibold tracking-widest text-muted-foreground uppercase">
                                        {{ t('details_expense_modal.amount') }}
                                    </h1>
                                    <p class="text-3xl font-bold tabular-nums">
                                        {{ formatExpense(expenseItem.amount, expenseItem.currency) }}
                                    </p>
                                </CardContent>
                            </Card>

                            <Card class="bg-card/50 py-0 mb-4">
                                <CardContent
                                    class="divide-y *:py-4 *:flex *:flex-wrap *:items-center *:justify-between"
                                >
                                    <DetailsListItem :label="t('expense.name')" :data="expenseItem.name" />
                                    <DetailsListItem
                                        :label="t('expense.desc')"
                                        :data="expenseItem.desc"
                                        v-if="expenseItem.desc"
                                    />
                                    <DetailsListItem
                                        :label="t('expense.created_at')"
                                        :data="
                                            formatUserDate(expenseItem.createdAt) +
                                            ' ' +
                                            formatUserTime(expenseItem.createdAt)
                                        "
                                        class="tabular-nums"
                                    />
                                    <DetailsListItem
                                        :label="t('expense.updated_at')"
                                        :data="
                                            formatUserDate(expenseItem.updatedAt) +
                                            ' ' +
                                            formatUserTime(expenseItem.updatedAt)
                                        "
                                        v-if="expenseItem.updatedAt && expenseItem.createdAt !== expenseItem.updatedAt"
                                        class="tabular-nums text-amber-600 dark:text-amber-300"
                                    />
                                </CardContent>
                            </Card>
                        </div>
                    </ScrollArea>
                </div>

                <div v-else-if="currentView === 'edit'" key="edit">
                    <form @submit.prevent="onSubmitUpdate()" id="updateExpenseForm" class="space-y-6 *:space-y-2">
                        <div>
                            <Label for="updateExpenseName">{{ t('expense.name') }}</Label>
                            <Input
                                v-model="expenseItemDraft.name"
                                id="updateExpenseName"
                                type="text"
                                maxlength="50"
                                :placeholder="t('expense.name_placeholder')"
                                required
                            />
                        </div>

                        <div>
                            <Label for="updateExpenseDesc">{{ t('expense.desc') }}</Label>
                            <Input
                                v-model="expenseItemDraft.desc as string"
                                id="updateExpenseDesc"
                                maxlength="50"
                                :placeholder="t('expense.desc_placeholder')"
                            />
                        </div>

                        <div class="grid grid-cols-2 gap-5 *:space-y-2">
                            <div>
                                <Label for="updateExpenseAmount">{{ t('expense.amount') }}</Label>
                                <Input
                                    v-model.number="expenseItemDraft.amount"
                                    id="updateExpenseAmount"
                                    type="number"
                                    placeholder="0.00"
                                    step="0.01"
                                    required
                                />
                            </div>

                            <div>
                                <Label for="updateExpenseCurrency">{{ t('expense.currency') }}</Label>
                                <Select v-model="expenseItemDraft.currency">
                                    <SelectTrigger id="updateExpenseCurrency" class="w-full">
                                        <SelectValue :placeholder="expensesStore.userCurrency" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem
                                            v-for="currency in CURRENCY_OPTIONS"
                                            :key="currency.code"
                                            :value="currency.code"
                                        >
                                            {{ currency.flag }} {{ currency.code }}
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </form>
                </div>

                <div v-else-if="currentView === 'delete'" key="delete" class="flex flex-col text-center space-y-6">
                    <p class="text-sm text-muted-foreground px-2 leading-relaxed">
                        {{ t('details_expense_modal.delete_confirm', { expense: expenseItem.name }) }}
                    </p>
                    <p class="text-sm text-destructive px-2 leading-relaxed">
                        {{ t('details_expense_modal.delete_confirm_flavor') }}
                    </p>
                </div>
            </Transition>
        </template>

        <template v-slot:footer>
            <Transition name="fade-view" mode="out-in">
                <div v-if="currentView === 'menu'" key="menu" class="grid grid-cols-2 gap-5 w-full">
                    <button
                        @click="currentView = 'edit'"
                        :disabled="userStore.isLocked"
                        class="flex flex-col items-center justify-center gap-2.5 p-3.5 rounded-xl border border-border bg-card/50 text-card-foreground shadow-lg hover:bg-accent transition-all text-xs font-semibold group"
                    >
                        <div
                            class="p-2 bg-primary/10 rounded-full text-primary transition-transform group-active:scale-95"
                        >
                            <SquarePen />
                        </div>
                        {{ t('edit') }}
                    </button>

                    <button
                        @click="currentView = 'delete'"
                        :disabled="userStore.isLocked"
                        class="flex flex-col items-center justify-center gap-2.5 p-3.5 rounded-xl border border-destructive/10 bg-card/50 text-destructive shadow-lg hover:bg-destructive/5 transition-all text-xs font-semibold group"
                    >
                        <div
                            class="p-2 bg-destructive/10 rounded-full text-destructive transition-transform group-active:scale-95"
                        >
                            <Trash2 />
                        </div>
                        {{ t('delete') }}
                    </button>
                </div>

                <Button
                    v-else-if="currentView === 'edit'"
                    key="edit"
                    type="submit"
                    form="updateExpenseForm"
                    class="w-full"
                    >{{ t('save_changes') }}</Button
                >

                <div v-else-if="currentView === 'delete'" key="delete" class="w-full grid grid-cols-2 gap-5">
                    <Button @click="currentView = 'menu'" variant="outline">{{ t('cancel') }}</Button>
                    <Button @click="onDeleteConfirm" variant="destructive">{{
                        t('details_expense_modal.delete_confirm_button')
                    }}</Button>
                </div>
            </Transition>
        </template>
    </ResponsiveModal>
</template>

<style scoped>
.fade-view-enter-active,
.fade-view-leave-active {
    transition:
        opacity 0.18s ease-in-out,
        transform 0.18s ease-in-out;
}

.fade-view-leave-to {
    opacity: 0;
    transform: translateY(-6px);
}

.fade-view-enter-from {
    opacity: 0;
    transform: translateY(6px);
}
</style>
