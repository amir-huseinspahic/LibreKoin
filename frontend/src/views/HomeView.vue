<script setup lang="ts">
import CalendarCard from '@/components/financial/CalendarCard.vue';
import DayExpensesCard from '@/components/financial/DayExpensesCard.vue';
import FinancialStatsCard from '@/components/financial/FinancialStatsCard.vue';
</script>

<template>
    <!-- To be honest, not proud of these mobile/desktop checks to lay them out  -->
    <div class="grid grid-cols-1 max-w-xl lg:max-w-6xl m-auto mt-4 gap-4 mb-6 lg:grid-cols-2 lg:mt-20">
        <FinancialStatsCard class="lg:hidden" />
        <div class="hidden lg:grid grid-cols-1 grid-rows-3 gap-4">
            <FinancialStatsCard class="hidden row-span-1 lg:block" />
            <DayExpensesCard class="row-span-2" />
        </div>
        <CalendarCard />
        <DayExpensesCard class="lg:hidden mb-6" />
    </div>
</template>
