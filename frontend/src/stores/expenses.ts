import { computed, ref, watch } from 'vue';

import { BudgetSnapshot, ExpensesData, ExpensesDataItem } from '@/types';
import { type DateValue, getLocalTimeZone, today } from '@internationalized/date';
import { defineStore } from 'pinia';

import { fetchExchange } from '@/lib/exchange';

export const useExpensesStore = defineStore(
    'expensesData',
    () => {
        const expensesList = ref<ExpensesData[]>([]);
        const pastMonthlyBudgetsList = ref<Record<string, BudgetSnapshot>>({});

        const selectedDate = ref<DateValue>(today(getLocalTimeZone()));
        const viewedDate = ref<DateValue>(today(getLocalTimeZone()));

        const userCurrency = ref('USD');
        const currentUserBudget = ref<number | null>(null);
        const rates = ref<Record<string, number>>({});
        const rateBase = ref('');
        const ratesLastFetched = ref<number | null>(null);

        // --- PRIVATE HELPERS ---
        function getCurrentMonthKey() {
            return today(getLocalTimeZone()).toString().slice(0, 7);
        }

        const getViewedMonthKey = computed(() => {
            return viewedDate.value.toString().slice(0, 7);
        });

        const convertToUserCurrency = (amount: number, currency: string): number => {
            if (currency === userCurrency.value) return amount;

            const rate = rates.value[currency] || 1;
            return amount / rate;
        };

        function archivePastMonths() {
            if (currentUserBudget.value === null) return;

            const currentMonthKey = getCurrentMonthKey();
            const monthsWithData = new Set(expensesList.value.map((day) => day.expenseDate.slice(0, 7)));

            monthsWithData.forEach((monthKey) => {
                if (monthKey < currentMonthKey && pastMonthlyBudgetsList.value[monthKey] === undefined) {
                    pastMonthlyBudgetsList.value[monthKey] = {
                        amount: currentUserBudget.value ?? 0,
                        currency: userCurrency.value,
                    };
                }
            });
        }

        // --- COMPUTED GETTERS ---
        const datesWithExpenses = computed(() => expensesList.value.map((date) => date.expenseDate));

        const selectedDayExpenses = computed(() => {
            if (!selectedDate.value) return [];
            const day = expensesList.value.find((day) => day.expenseDate === selectedDate.value?.toString());

            return day ? day.expenseItems : [];
        });

        const selectedDayTotal = computed((): number => {
            const total = selectedDayExpenses.value.reduce(
                (sum, item) => sum + convertToUserCurrency(item.amount, item.currency),
                0,
            );

            return Number(total.toFixed(2));
        });

        const viewedMonthTotal = computed((): number => {
            const monthPrefix = getViewedMonthKey.value;

            const total = expensesList.value
                .filter((day) => day.expenseDate.startsWith(monthPrefix))
                .reduce(
                    (sum, day) =>
                        sum +
                        day.expenseItems.reduce(
                            (daySum, item) => daySum + convertToUserCurrency(item.amount, item.currency),
                            0,
                        ),
                    0,
                );

            return Number(total.toFixed(2));
        });

        const remainingBudget = computed((): number | null => {
            const viewedMonthKey = getViewedMonthKey.value;
            const currentMonthKey = getCurrentMonthKey();

            let allowedBudget: number | null = currentUserBudget.value;
            let targetCurrency = userCurrency.value;

            // This is a check to verify if the user has archived budgets
            if (viewedMonthKey < currentMonthKey) {
                const historicalSnapshot = pastMonthlyBudgetsList.value[viewedMonthKey];
                if (historicalSnapshot) {
                    allowedBudget = historicalSnapshot.amount;
                    targetCurrency = historicalSnapshot.currency;
                }
            }

            // If the user never used the budget feature, bail immediately
            if (allowedBudget === null) return null;

            const monthPrefix = getViewedMonthKey.value;
            const rawSpentInTargetCurrency = expensesList.value
                .filter((day) => day.expenseDate.startsWith(monthPrefix))
                .reduce((sum, day) => {
                    return (
                        sum +
                        day.expenseItems.reduce((daySum, item) => {
                            if (item.currency === targetCurrency) {
                                return daySum + item.amount;
                            }

                            const amountInLiveBase =
                                item.currency === userCurrency.value
                                    ? item.amount
                                    : item.amount / (rates.value[item.currency] || 1);

                            const amountInTarget =
                                targetCurrency === userCurrency.value
                                    ? amountInLiveBase
                                    : amountInLiveBase * (rates.value[targetCurrency] || 1);

                            return daySum + amountInTarget;
                        }, 0)
                    );
                }, 0);

            return Number((allowedBudget - rawSpentInTargetCurrency).toFixed(2));
        });

        const budgetContext = computed(() => {
            const viewedMonthKey = getViewedMonthKey.value;
            const currentMonthKey = getCurrentMonthKey();

            if (viewedMonthKey < currentMonthKey) {
                const snapshot = pastMonthlyBudgetsList.value[viewedMonthKey];

                return {
                    limit: snapshot?.amount ?? null,
                    currency: snapshot?.currency ?? userCurrency.value,
                    isArchived: true,
                };
            }

            return {
                limit: currentUserBudget.value,
                currency: userCurrency.value,
                isArchived: false,
            };
        });

        // --- ACTIONS (API & CRUD) ---
        async function loadRates() {
            const now = Date.now();
            const oneHour = 3600000;

            const hasFreshTime = ratesLastFetched.value && now - ratesLastFetched.value < oneHour;
            const hasMatchingBase = rateBase.value === userCurrency.value;

            if (hasFreshTime && hasMatchingBase) {
                console.log('Rates still fresh, using cache');
                return;
            }

            const result = await fetchExchange(userCurrency.value);
            if (result) {
                rates.value = { ...result, [userCurrency.value]: 1 };
                rateBase.value = userCurrency.value;
                ratesLastFetched.value = now;
                console.log('Rates are old or base has changed, fetching...');
            }
        }

        function createExpense(data: Omit<ExpensesDataItem, 'id' | 'baseAmount'>) {
            if (!selectedDate.value) return;
            const dateStr = selectedDate.value.toString();
            const timestampISO = new Date().toISOString();

            let dayEntry = expensesList.value.find((d) => d.expenseDate === dateStr);
            if (!dayEntry) {
                dayEntry = {
                    id: crypto.randomUUID(),
                    expenseDate: dateStr,
                    expenseItems: [],
                    createdAt: timestampISO,
                };
                expensesList.value.push(dayEntry);
            }

            const baseAmount = convertToUserCurrency(data.amount, data.currency);
            dayEntry.expenseItems.push({
                id: Date.now(),
                ...data,
                baseAmount: Number(baseAmount.toFixed(2)),
                createdAt: timestampISO,
            });

            archivePastMonths();
        }

        function updateExpense(date: string, expenseID: number, data: Partial<ExpensesDataItem>) {
            const day = expensesList.value.find((day) => day.expenseDate === date);
            const expense = day?.expenseItems.find((expense) => expense.id === expenseID);
            if (!expense) return;

            if (data.amount !== undefined || data.currency !== undefined) {
                const currency = data.currency || expense.currency;
                const amount = data.amount ?? expense.amount;
                const base = convertToUserCurrency(amount, currency);
                expense.baseAmount = Number(base.toFixed(2));
            }

            Object.assign(expense, { ...data, updatedAt: new Date().toISOString() });
        }

        function deleteExpense(dateString: string, entryID: number) {
            const dayIndex = expensesList.value.findIndex((d) => d.expenseDate === dateString);
            if (dayIndex === -1) return;

            const day = expensesList.value[dayIndex];
            day.expenseItems = day.expenseItems.filter((item) => item.id !== entryID);
            if (day.expenseItems.length === 0) expensesList.value.splice(dayIndex, 1);
        }

        archivePastMonths();
        watch(userCurrency, loadRates);

        // --- EXPORTS ---
        return {
            // State / Config
            expensesList,
            pastMonthlyBudgetsList,
            selectedDate,
            viewedDate,
            userCurrency,
            currentUserBudget,
            rates,
            rateBase,
            ratesLastFetched,
            // Getters
            datesWithExpenses,
            selectedDayExpenses,
            selectedDayTotal,
            viewedMonthTotal,
            remainingBudget,
            budgetContext,
            // Actions
            loadRates,
            createExpense,
            updateExpense,
            deleteExpense,
        };
    },
    {
        persist: {
            key: 'app-data',
            storage: localStorage,
            pick: [
                'expensesList',
                'pastMonthlyBudgetsList',
                'userCurrency',
                'currentUserBudget',
                'rates',
                'rateBase',
                'ratesLastFetched',
            ],
        },
    },
);
