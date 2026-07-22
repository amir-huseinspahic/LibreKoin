<script setup lang="ts">
import Logo from '@/assets/LibreKoinLogo.webp';

import { useUserStore } from '@/stores/user';

import SettingsDialog from '@/components/modals/SettingsDialog.vue';
import ThemeMenu from '@/components/settings/ThemeMenu.vue';

const userStore = useUserStore();
</script>

<template>
    <header class="w-full border-b border-border/40">
        <div class="flex flex-row items-center justify-between h-14 px-4 max-w-7xl mx-auto select-none">
            <div class="flex flex-row justify-center items-center space-x-2">
                <img
                    :src="Logo"
                    alt="Logo"
                    width=""
                    height=""
                    class="w-8 h-8 bg-secondary-foreground dark:bg-inherit rounded-lg p-0.5"
                />
                <p class="text-sm font-bold tracking-wider">LibreKoin</p>
            </div>

            <div class="flex flex-row items-center gap-3">
                <SettingsDialog v-if="userStore.seenWelcomeSetup" />
                <ThemeMenu />
            </div>
        </div>
    </header>
</template>
