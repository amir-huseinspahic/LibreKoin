export interface ExpensesDataItem {
    id: number,
    name: string,
    amount: number,
    currency: string,
    baseAmount: number,
    desc?: string | null,
    createdAt?: string | null,
    updatedAt?: string | null
}

export interface ExpensesData {
    id: string,
    expenseItems: ExpensesDataItem[],
    expenseDate: string,
    createdAt?: string | null,
    updatedAt?: string | null
}
