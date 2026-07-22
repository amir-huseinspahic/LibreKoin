<script setup lang="ts">
import { nextTick } from 'vue';

import { useColorMode } from '@vueuse/core';
import { MoonIcon, SunIcon } from 'lucide-vue-next';
import { useI18n } from 'vue-i18n';

import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const mode = useColorMode();
const { t } = useI18n();

const changeTheme = (event: MouseEvent, newTheme: 'light' | 'dark' | 'auto') => {
    if (!document.startViewTransition) {
        mode.value = newTheme;
        return;
    }

    const x = event.clientX;
    const y = event.clientY;
    const endRadius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    const transition = document.startViewTransition(async () => {
        mode.value = newTheme;
        await nextTick();
    });

    transition.ready.then(() => {
        document.documentElement.animate(
            {
                clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`],
            },
            {
                duration: 500,
                easing: 'ease-in-out',
                pseudoElement: '::view-transition-new(root)',
            },
        );
    });
};
</script>

<template>
    <DropdownMenu>
        <DropdownMenuTrigger as-child>
            <Button variant="outline">
                <SunIcon class="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <MoonIcon
                    class="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100"
                />
                <span class="sr-only">{{ t('sr.theme_toggle') }}</span>
            </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
            <DropdownMenuItem @click="changeTheme($event, 'light')">{{ t('theme_select.light') }}</DropdownMenuItem>
            <DropdownMenuItem @click="changeTheme($event, 'dark')">{{ t('theme_select.dark') }}</DropdownMenuItem>
            <DropdownMenuItem @click="changeTheme($event, 'auto')">{{ t('theme_select.auto') }}</DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>
</template>
