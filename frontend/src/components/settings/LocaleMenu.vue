<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Languages } from 'lucide-vue-next';
import { LOCALE_OPTIONS } from '@/constants';

const { t, locale } = useI18n();

const setLanguage = (code: string) => {
    locale.value = code;
    localStorage.setItem('i18nextLng', code);
};
</script>

<template>
    <DropdownMenu>
        <DropdownMenuTrigger as-child>
            <Button variant="outline" size="sm" class="gap-2">
                <Languages class="h-4 w-4" />
                <span v-if="locale === 'bs'">{{ t('locales.bs') }}</span>
                <span v-else>{{ t('locales.en') }}</span>
            </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
            <DropdownMenuItem
                v-for="locale in LOCALE_OPTIONS"
                :key="locale.code"
                @click="setLanguage(locale.code)"
                class="cursor-pointer"
            >
                <span class="mr-2">{{ locale.flag }}</span>
                {{ t(locale.label) }}
            </DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>
</template>
