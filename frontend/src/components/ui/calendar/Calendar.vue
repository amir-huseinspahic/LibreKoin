<script lang="ts" setup>
import { HTMLAttributes, ref, watch, type Ref } from 'vue';
import { computed, toRaw } from 'vue';

import { BOSNIAN_MONTHS, BOSNIAN_MONTHS_SHORT } from '@/constants';
import { getLocalTimeZone, today } from '@internationalized/date';
import { createReusableTemplate, reactiveOmit, useVModel, useSwipe } from '@vueuse/core';
import type { CalendarRootEmits, CalendarRootProps, DateValue } from 'reka-ui';
import { CalendarRoot, useDateFormatter, useForwardPropsEmits } from 'reka-ui';
import { createYear, createYearRange, toDate } from 'reka-ui/date';

import { useExpensesStore } from '@/stores/expenses';

import { cn } from '@/lib/utils';

import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';

import type { LayoutTypes } from '.';
import {
    CalendarCell,
    CalendarCellTrigger,
    CalendarGrid,
    CalendarGridBody,
    CalendarGridHead,
    CalendarGridRow,
    CalendarHeadCell,
    CalendarHeader,
    CalendarHeading,
    CalendarNextButton,
    CalendarPrevButton,
} from '.';

const props = withDefaults(
    defineProps<
        CalendarRootProps & {
            class?: HTMLAttributes['class'];
            layout?: LayoutTypes;
            yearRange?: DateValue[];
        }
    >(),
    {
        modelValue: undefined,
        layout: undefined,
    },
);
const emits = defineEmits<CalendarRootEmits>();

const delegatedProps = reactiveOmit(props, 'class', 'layout', 'placeholder');

const placeholder = useVModel(props, 'placeholder', emits, {
    passive: true,
    defaultValue: props.defaultPlaceholder ?? today(getLocalTimeZone()),
}) as Ref<DateValue>;

const formatter = useDateFormatter(props.locale ?? 'en');

const yearRange = computed(() => {
    return (
        props.yearRange ??
        createYearRange({
            start:
                props?.minValue ??
                (toRaw(placeholder.value) ?? props.defaultPlaceholder ?? today(getLocalTimeZone())).cycle('year', -100),

            end:
                props?.maxValue ??
                (toRaw(placeholder.value) ?? props.defaultPlaceholder ?? today(getLocalTimeZone())).cycle('year', 10),
        })
    );
});

const [DefineMonthTemplate, ReuseMonthTemplate] = createReusableTemplate<{ date: DateValue }>();
const [DefineYearTemplate, ReuseYearTemplate] = createReusableTemplate<{ date: DateValue }>();

const forwarded = useForwardPropsEmits(delegatedProps, emits);

const containerRef = ref<HTMLElement | null>(null);

useSwipe(containerRef, {
    threshold: 40,
    onSwipeEnd(_, direction) {
        if (!placeholder.value) return;

        if (direction === 'left') {
            placeholder.value = placeholder.value.add({ months: 1 });
        } else if (direction === 'right') {
            placeholder.value = placeholder.value.subtract({ months: 1 });
        }
    },
});

const slideDirection = ref<'next' | 'prev'>('next');

watch(placeholder, (newDate, oldDate) => {
    if (newDate && oldDate) {
        if (newDate.compare(oldDate) > 0) {
            slideDirection.value = 'next';
        } else {
            slideDirection.value = 'prev';
        }
    }
});

const bsDays = ['P', 'U', 'S', 'Č', 'P', 'S', 'N'];
const expensesStore = useExpensesStore();
</script>

<template>
    <DefineMonthTemplate v-slot="{ date }">
        <div class="**:data-[slot=native-select-icon]:right-1">
            <div class="relative">
                <div class="absolute inset-0 flex h-full items-center text-sm pl-2 pointer-events-none">
                    <template v-if="props.locale === 'bs-BA'">
                        {{ BOSNIAN_MONTHS_SHORT[date.month] }}
                    </template>
                    <template v-else>
                        {{ formatter.custom(toDate(date), { month: 'short' }) }}
                    </template>
                </div>
                <NativeSelect
                    class="text-xs h-8 pr-6 pl-2 text-transparent relative"
                    :model-value="date.month"
                    @change="
                        (e: Event) => {
                            placeholder = placeholder.set({
                                month: Number((e?.target as any)?.value),
                            });
                        }
                    "
                >
                    <NativeSelectOption
                        v-for="month in createYear({ dateObj: date })"
                        :key="month.toString()"
                        :value="month.month"
                        :selected="date.month === month.month"
                    >
                        <template v-if="props.locale === 'bs-BA'">
                            {{ BOSNIAN_MONTHS_SHORT[month.month] }}
                        </template>
                        <template v-else>
                            {{ formatter.custom(toDate(month), { month: 'short' }) }}
                        </template>
                    </NativeSelectOption>
                </NativeSelect>
            </div>
        </div>
    </DefineMonthTemplate>

    <DefineYearTemplate v-slot="{ date }">
        <div class="**:data-[slot=native-select-icon]:right-1">
            <div class="relative">
                <div class="absolute inset-0 flex h-full items-center text-sm pl-2 pointer-events-none">
                    {{ formatter.custom(toDate(date), { year: 'numeric' }) }}
                </div>
                <NativeSelect
                    class="text-xs h-8 pr-6 pl-2 text-transparent relative"
                    :model-value="date.year"
                    @change="
                        (e: Event) => {
                            placeholder = placeholder.set({
                                year: Number((e?.target as any)?.value),
                            });
                        }
                    "
                >
                    <NativeSelectOption
                        v-for="year in yearRange"
                        :key="year.toString()"
                        :value="year.year"
                        :selected="date.year === year.year"
                    >
                        {{ formatter.custom(toDate(year), { year: 'numeric' }) }}
                    </NativeSelectOption>
                </NativeSelect>
            </div>
        </div>
    </DefineYearTemplate>

    <div ref="containerRef" class="touch-pan-y select-none active:cursor-grabbing relative w-full overflow-hidden">
        <CalendarRoot
            v-slot="{ grid, weekDays, date }"
            v-bind="forwarded"
            v-model:placeholder="placeholder"
            data-slot="calendar"
            :class="cn('p-3 w-full', props.class)"
        >
            <CalendarHeader class="pt-0">
                <nav class="flex items-center gap-1 absolute top-0 inset-x-0 justify-between z-10">
                    <CalendarPrevButton>
                        <slot name="calendar-prev-icon" />
                    </CalendarPrevButton>
                    <CalendarNextButton>
                        <slot name="calendar-next-icon" />
                    </CalendarNextButton>
                </nav>

                <slot name="calendar-heading" :date="date" :month="ReuseMonthTemplate" :year="ReuseYearTemplate">
                    <template v-if="layout === 'month-and-year'">
                        <div class="flex items-center justify-center gap-1">
                            <ReuseMonthTemplate :date="date" />
                            <ReuseYearTemplate :date="date" />
                        </div>
                    </template>
                    <template v-else>
                        <div class="flex items-center justify-center gap-1 font-medium">
                            <template v-if="props.locale === 'bs-BA'">
                                {{ BOSNIAN_MONTHS[date.month] }} {{ date.year }}
                            </template>
                            <template v-else>
                                <CalendarHeading />
                            </template>
                        </div>
                    </template>
                </slot>
            </CalendarHeader>

            <Transition
                mode="out-in"
                enter-active-class="transition ease-out duration-200 transform"
                leave-active-class="transition ease-in duration-150 transform"
                :enter-from-class="slideDirection === 'next' ? 'opacity-0 translate-x-6' : 'opacity-0 -translate-x-6'"
                enter-to-class="opacity-100 translate-x-0"
                leave-from-class="opacity-100 translate-x-0"
                :leave-to-class="slideDirection === 'next' ? 'opacity-0 -translate-x-6' : 'opacity-0 translate-x-6'"
            >
                <div
                    :key="`${placeholder.month}-${placeholder.year}`"
                    class="flex flex-col gap-y-4 mt-4 sm:flex-row sm:gap-x-4 sm:gap-y-0 w-full"
                >
                    <CalendarGrid v-for="month in grid" :key="month.value.toString()">
                        <CalendarGridHead>
                            <CalendarGridRow>
                                <CalendarHeadCell v-for="(day, index) in weekDays" :key="index">
                                    <template v-if="props.locale === 'bs-BA'">
                                        {{ bsDays[index] }}
                                    </template>
                                    <template v-else>
                                        {{ day }}
                                    </template>
                                </CalendarHeadCell>
                            </CalendarGridRow>
                        </CalendarGridHead>
                        <CalendarGridBody>
                            <CalendarGridRow
                                v-for="(weekDates, index) in month.rows"
                                :key="`weekDate-${index}`"
                                class="mt-2 w-full"
                            >
                                <CalendarCell v-for="weekDate in weekDates" :key="weekDate.toString()" :date="weekDate">
                                    <CalendarCellTrigger
                                        :day="weekDate"
                                        :month="month.value"
                                        :class="
                                            cn(
                                                'w-full h-full rounded-md aspect-square transition-colors',
                                                expensesStore.datesWithExpenses.includes(weekDate.toString())
                                                    ? 'bg-primary/15 font-bold text-primary dark:text-primary-foreground'
                                                    : '',
                                            )
                                        "
                                    />
                                </CalendarCell>
                            </CalendarGridRow>
                        </CalendarGridBody>
                    </CalendarGrid>
                </div>
            </Transition>
        </CalendarRoot>
    </div>
</template>
