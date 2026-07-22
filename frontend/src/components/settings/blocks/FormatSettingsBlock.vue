<script setup lang="ts">
import { useI18n } from 'vue-i18n';

import DateFormatSelect from '@/components/settings/DateFormatSelect.vue';
import TimeFormatSelect from '@/components/settings/TimeFormatSelect.vue';
import SettingsBlock from '@/components/settings/blocks/SettingsBlock.vue';

defineProps<{
    displayTimeSetting?: boolean;
    displayDateSetting?: boolean;
}>();

const { t } = useI18n();
</script>

<template>
    <SettingsBlock :block-title="t('settings_modal.regional_format')">
        <div v-if="!displayTimeSetting" class="py-3 space-y-1">
            <p class="font-medium text-sm text-muted-foreground">{{ t('settings_modal.time') }}</p>
            <TimeFormatSelect />
        </div>
        <div v-if="!displayDateSetting" class="py-3 space-y-1">
            <p class="font-medium text-sm text-muted-foreground">{{ t('settings_modal.date') }}</p>
            <DateFormatSelect />
        </div>
    </SettingsBlock>
</template>
