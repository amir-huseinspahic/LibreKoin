<script setup lang="ts">
import { useI18n } from 'vue-i18n';

import { useUserStore } from '@/stores/user';

import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

const userStore = useUserStore();
const { t } = useI18n();
</script>

<template>
    <div class="flex items-start gap-3 w-full">
        <Checkbox id="retroactiveEdit" :default-value="true" v-model="userStore.allowRetroactiveEdits" />
        <div class="grid gap-2">
            <Label for="retroactiveEdit" class="font-medium text-sm text-muted-foreground">{{
                t('settings_modal.retro_edit_title')
            }}</Label>
            <p class="text-muted-foreground text-sm">{{ t('settings_modal.retro_edit_desc') }}</p>
        </div>
    </div>
</template>
