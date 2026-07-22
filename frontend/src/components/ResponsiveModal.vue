<script setup lang="ts">
import { computed, ref } from 'vue';

import { useMediaQuery } from '@vueuse/core';

import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from '@/components/ui/drawer';

const isDesktop = useMediaQuery('(min-width: 640px)');

const Modal = computed(() => ({
    Root: isDesktop.value ? Dialog : Drawer,
    Trigger: isDesktop.value ? DialogTrigger : DrawerTrigger,
    Content: isDesktop.value ? DialogContent : DrawerContent,
    Header: isDesktop.value ? DialogHeader : DrawerHeader,
    Title: isDesktop.value ? DialogTitle : DrawerTitle,
    Description: isDesktop.value ? DialogDescription : DrawerDescription,
    Footer: isDesktop.value ? DialogFooter : DrawerFooter,
    Close: isDesktop.value ? DialogClose : DrawerClose,
}));

const open = defineModel<boolean>('open', { default: false });
</script>

<template>
    <component :is="Modal.Root" v-model:open="open">
        <component :is="Modal.Trigger" as-child @click="(e: MouseEvent) => (e.currentTarget as HTMLElement)?.blur()">
            <slot name="buttonTrigger"></slot>
        </component>
        <component
            :is="Modal.Content"
            class="sm:max-w-md"
            :class="[{ 'px-2 pb-8 *:px-4': !isDesktop }]"
            @interact-outside="
                (event) => {
                    const target = event.target as HTMLElement;
                    if (target?.closest('[data-sonner-toaster]')) return event.preventDefault();
                }
            "
        >
            <component :is="Modal.Header">
                <component :is="Modal.Title"><slot name="modal-title"></slot></component>
                <component :is="Modal.Description"><slot name="modal-desc"></slot></component>
            </component>

            <slot></slot>

            <component :is="Modal.Footer" class="pt-4">
                <slot name="footer"></slot>
                <component :is="Modal.Close" as-child>
                    <slot name="buttonClose"></slot>
                </component>
            </component>
        </component>
    </component>
</template>
