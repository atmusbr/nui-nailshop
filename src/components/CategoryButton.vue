<script setup>
import { theme } from "@stores/theme";
import Hand from "@icons/Hand.vue";
import Length from "@icons/Length.vue";
import Nail from "@icons/Nail.vue";
defineProps({ icon: String, label: String, active: Boolean });
const icons = { hand: Hand, length: Length, nail: Nail, color: Hand };
</script>
<template>
  <button
    type="button"
    class="group relative w-[4.5rem] h-[4.5rem] min-w-[4.5rem] min-h-[4.5rem] rounded-2xl flex items-center justify-center"
    :class="
      active
        ? theme.grayscale
          ? 'bg-white text-black'
          : 'bg-main text-mainText'
        : theme.grayscale
          ? 'bg-white/5 text-white/60 hover:bg-white hover:text-black'
          : 'bg-white/5 text-white/60 hover:bg-main/15 hover:text-main'
    "
    @click="$emit('click')"
  >
    <component :is="icons[icon]" class="size-8" /><span
      class="pointer-events-none absolute left-full top-1/2 z-20 ml-3 -translate-y-1/2 whitespace-nowrap rounded-lg bg-black/80 px-2.5 py-1.5 text-xs font-semibold tracking-wide text-white opacity-0 group-hover:opacity-100"
      >{{ label }}</span
    >
  </button>
</template>
