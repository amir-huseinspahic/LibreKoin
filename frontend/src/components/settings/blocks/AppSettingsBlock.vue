<script setup lang="ts">
import { useI18n } from 'vue-i18n';

import LocaleMenu from '@/components/settings/LocaleMenu.vue';
import RetroactiveEditsCheckmark from '@/components/settings/RetroactiveEditsCheckmark.vue';
import ThemeMenu from '@/components/settings/ThemeMenu.vue';
import SettingsBlock from '@/components/settings/blocks/SettingsBlock.vue';

defineProps<{
    disableThemeMenu?: boolean;
    disableLocaleMenu?: boolean;
    disableEditsMenu?: boolean;
}>();

const { t } = useI18n();
</script>

<template>
    <SettingsBlock :block-title="t('settings_modal.app_settings')">
        <div v-if="!disableLocaleMenu" class="py-3 flex items-center justify-between gap-4">
            <span class="font-medium text-sm text-muted-foreground">{{ t('settings_modal.language') }}</span>
            <LocaleMenu />
        </div>
        <div v-if="!disableThemeMenu" class="py-3 flex items-center justify-between gap-4">
            <span class="font-medium text-sm text-muted-foreground">{{ t('settings_modal.theme') }}</span>
            <ThemeMenu />
        </div>
        <div v-if="!disableEditsMenu" class="py-3 flex">
            <RetroactiveEditsCheckmark />
        </div>
    </SettingsBlock>
</template>
