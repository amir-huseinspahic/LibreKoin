<script setup lang="ts">
import { onMounted } from 'vue';

import router from '@/router';
import { RouterView } from 'vue-router';
import 'vue-sonner/style.css';

import { useExpensesStore } from '@/stores/expenses';
import { useUserStore } from '@/stores/user';

import { Toaster } from '@/components/ui/sonner';

import Header from '@/components/Header.vue';

const expensesStore = useExpensesStore();
const userStore = useUserStore();

onMounted(() => {
    if (!userStore.seenWelcomeSetup) {
        router.push('welcome');
        return;
    }

    expensesStore.loadRates();
});
</script>

<template>
    <div class="w-full min-h-dvh bg-background text-foreground overflow-hidden">
        <div data-vaul-drawer-wrapper>
            <Header v-if="!$route.meta.hideHeader" />

            <main class="mx-2">
                <RouterView v-slot="{ Component, route }">
                    <Transition name="slide-up" mode="out-in" appear>
                        <component :is="Component" :key="route.path" />
                    </Transition>
                </RouterView>
            </main>

            <Toaster position="top-center" />
        </div>
    </div>
</template>

<style>
.slide-up-enter-active,
.slide-up-leave-active {
    transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.slide-up-leave-to {
    opacity: 0;
    transform: translateY(8px);
}

.slide-up-enter-from {
    opacity: 0;
    transform: translateY(16px);
}

.pop-enter-active {
    transition: all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.pop-enter-from {
    opacity: 0;
    transform: scale(0.92);
}

.pop-leave-active {
    transition: all 0.22s cubic-bezier(0.32, 0, 0.67, 0);
}

.pop-leave-to {
    opacity: 0;
    transform: scale(0.96);
}
</style>
