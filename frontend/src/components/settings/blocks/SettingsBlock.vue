<script setup lang="ts">
import { Card, CardContent } from '@/components/ui/card';

defineProps<{
    blockTitle: String;
}>();
</script>

<template>
    <div class="space-y-1">
        <p class="text-[11px] font-medium uppercase tracking-wider text-muted-foreground px-4">{{ blockTitle }}</p>
        <Card class="bg-card/50 py-1">
            <CardContent class="overflow-hidden divide-y divide-border/40">
                <slot></slot>
            </CardContent>
        </Card>
    </div>
</template>
