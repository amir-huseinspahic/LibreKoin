<script setup lang="ts">
import type { HTMLAttributes } from 'vue';

import { cn } from '@/lib/utils';

const props = defineProps<{
    label: String;
    data: Number | String;
    class?: HTMLAttributes['class'];
}>();
</script>

<template>
    <div class="relative">
        <p class="text-xs text-muted-foreground font-semibold tracking-wider py-1">{{ label }}</p>
        <p :class="'py-1 ' + cn(props.class)">{{ data }}</p>
    </div>
</template>
