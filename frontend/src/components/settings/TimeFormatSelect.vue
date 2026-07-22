<script setup lang="ts">
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useUserStore } from '@/stores/user';
import { onMounted, onUnmounted, ref } from 'vue';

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

const getTimeFormatLabel = (is12h: boolean) => {
    if (userStore.preferTimeFormat12 == null) return 'Select time format';

    let hours = now.value.getHours();
    const minutes = pad(now.value.getMinutes());
    const seconds = pad(now.value.getSeconds());

    if (is12h) {
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12;
        return `12-Hour Clock (${pad(hours)}:${minutes}:${seconds} ${ampm})`;
    }

    return `24-Hour Clock (${pad(hours)}:${minutes}:${seconds})`;
};
</script>

<template>
    <Select
        :model-value="userStore.preferTimeFormat12 ? '12' : '24'"
        @update:model-value="(val) => (userStore.preferTimeFormat12 = val === '12')"
    >
        <SelectTrigger class="w-fit truncate tabular-nums">
            <span>{{ getTimeFormatLabel(userStore.preferTimeFormat12) }}</span>
        </SelectTrigger>
        <SelectContent>
            <SelectItem value="12">{{ getTimeFormatLabel(true) }}</SelectItem>
            <SelectItem value="24">{{ getTimeFormatLabel(false) }}</SelectItem>
        </SelectContent>
    </Select>
</template>
