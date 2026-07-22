<script setup lang="ts">
import { ref } from 'vue';

import { CURRENCY_OPTIONS } from '@/constants';
import { PlusIcon } from 'lucide-vue-next';
import { useI18n } from 'vue-i18n';
import { toast } from 'vue-sonner';

import { useExpensesStore } from '@/stores/expenses';
import { useUserStore } from '@/stores/user';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

import ResponsiveModal from '@/components/ResponsiveModal.vue';

const expensesStore = useExpensesStore();
const userStore = useUserStore();
const { t } = useI18n();

const expenseItemDraft = ref({
    name: '',
    amount: 0.0,
    description: '',
    selectedCurrency: '',
});

const isModalOpen = ref(false);

const onSubmitCreate = () => {
    if (!expenseItemDraft.value || expenseItemDraft.value.amount <= 0) return;

    expensesStore.createExpense({
        name: expenseItemDraft.value.name,
        desc: expenseItemDraft.value.description,
        amount: Number(expenseItemDraft.value.amount),
        currency: expenseItemDraft.value.selectedCurrency
            ? expenseItemDraft.value.selectedCurrency
            : expensesStore.userCurrency,
    });

    toast.success(expenseItemDraft.value.name + t('toast.expense_added'));
    isModalOpen.value = false;
    expenseItemDraft.value.name = '';
    expenseItemDraft.value.amount = 0.0;
    expenseItemDraft.value.description = '';
    expenseItemDraft.value.selectedCurrency = '';
};
</script>

<template>
    <ResponsiveModal v-model:open="isModalOpen">
        <template v-slot:buttonTrigger>
            <Button :disabled="userStore.isLocked">
                <PlusIcon />
                {{ t('add') }}
            </Button>
            <span class="sr-only">{{ t('sr.create_expense') }}</span>
        </template>

        <template v-slot:modal-title>{{ t('create_expense_modal.title') }}</template>

        <template v-slot:default>
            <form @submit.prevent="onSubmitCreate()" id="createExpenseForm" class="space-y-6 *:space-y-2">
                <div>
                    <Label for="createExpenseName">{{ t('expense.name') }}</Label>
                    <Input
                        v-model="expenseItemDraft.name"
                        id="createExpenseName"
                        type="text"
                        maxlength="50"
                        :placeholder="t('expense.name_placeholder')"
                        required
                    />
                </div>

                <div>
                    <Label for="createExpenseDesc">{{ t('expense.desc') }}</Label>
                    <Input
                        v-model="expenseItemDraft.description"
                        id="createExpenseDesc"
                        maxlength="50"
                        :placeholder="t('expense.desc_placeholder')"
                    />
                </div>

                <div class="grid grid-cols-2 gap-5 *:space-y-2">
                    <div>
                        <Label for="createExpenseAmount">{{ t('expense.amount') }}</Label>
                        <Input
                            v-model.number="expenseItemDraft.amount"
                            id="createExpenseAmount"
                            type="number"
                            placeholder="0.00"
                            step="0.01"
                            required
                        />
                    </div>

                    <div>
                        <Label for="createExpenseCurrency">{{ t('expense.currency') }}</Label>
                        <Select v-model="expenseItemDraft.selectedCurrency">
                            <SelectTrigger id="createExpenseCurrency" class="w-full">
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
        </template>

        <template v-slot:buttonClose>
            <Button type="submit" form="createExpenseForm" class="mt-2 w-full md:mt-6 md:mb-1">{{
                t('create_expense_modal.submit_button')
            }}</Button>
        </template>
    </ResponsiveModal>
</template>
