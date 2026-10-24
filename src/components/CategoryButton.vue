<script setup>
import { theme } from "@stores/theme";
import Ruler from "@icons/Ruler.vue";
import Palette from "@icons/Palette.vue";
import PaintBrush from "@icons/PaintBrush.vue";
defineProps({ icon: String, label: String, active: Boolean });
const icons = { length: Ruler, nail: PaintBrush, color: Palette };
</script>
<template>
  <button
    type="button"
    class="size-16 shrink-0 flex items-center justify-center rounded transition-colors focus-visible:ring-1 focus-visible:ring-white/50"
    :title="label"
    :aria-label="label"
    :aria-pressed="active"
    :class="
      active
        ? theme.grayscale
          ? 'bg-white text-black'
          : 'bg-main text-mainText'
        : theme.grayscale
          ? 'bg-from/40 text-white hover:bg-white hover:text-black'
          : 'bg-from/40 text-main hover:bg-main hover:text-mainText'
    "
    @click="$emit('click')"
  >
    <component :is="icons[icon]" class="size-9" />
  </button>
</template>
