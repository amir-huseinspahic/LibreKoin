<script setup lang="ts">
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { onMounted, onUnmounted, ref } from 'vue';
import { useUserStore } from '@/stores/user';
import { DateFormat } from '@/types';

const userStore = useUserStore();

const now = ref<Date>(new Date());
let timer: ReturnType<typeof setInterval>;

onMounted(() => {
    timer = setInterval(() => {
        now.value = new Date();
    }, 1000);
});

onUnmounted(() => {
    clearInterval(timer);
});

const pad = (n: number) => String(n).padStart(2, '0');

const getDateFormatLabel = (type: DateFormat) => {
    if (userStore.dateFormat == null) return 'Select date format';

    const year = now.value.getFullYear();
    const month = pad(now.value.getMonth() + 1);
    const day = pad(now.value.getDate());

    const formats = {
        dmy: `Day / Month / Year (${day}/${month}/${year})`,
        mdy: `Month / Day / Year (${month}/${day}/${year})`,
        ymd: `Year / Month / Day (${year}/${month}/${day})`,
    };
    return formats[type];
};
</script>

<template>
    <Select v-model="userStore.dateFormat">
        <SelectTrigger class="w-fit truncate tabular-nums">
            <span>{{ getDateFormatLabel(userStore.dateFormat) }}</span>
        </SelectTrigger>
        <SelectContent>
            <SelectItem value="dmy">{{ getDateFormatLabel('dmy') }}</SelectItem>
            <SelectItem value="mdy">{{ getDateFormatLabel('mdy') }}</SelectItem>
            <SelectItem value="ymd">{{ getDateFormatLabel('ymd') }}</SelectItem>
        </SelectContent>
    </Select>
</template>
