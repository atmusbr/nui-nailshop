<script setup>
import { useSettings, fingers } from "@stores/settings";
import { theme } from "@stores/theme";
import Finger from "@icons/Finger.vue";
const store = useSettings();
const selectionClass = (active) => active
  ? theme.value.grayscale ? "bg-white text-black" : "bg-main text-mainText"
  : theme.value.grayscale
    ? "bg-from/40 text-white/50 hover:bg-white hover:text-black"
    : "bg-from/40 text-white/50 hover:bg-main hover:text-mainText";
</script>

<template>
  <div class="flex shrink-0 flex-col gap-3">
    <div class="grid grid-cols-2 gap-2">
      <button
        v-for="hand in [{ id: 'left', label: 'Mão esquerda' }, { id: 'right', label: 'Mão direita' }]"
        :key="hand.id"
        type="button"
        class="h-12 rounded text-sm font-medium transition-colors focus-visible:ring-1 focus-visible:ring-white/50"
        :class="selectionClass(store.hand === hand.id)"
        :aria-pressed="store.hand === hand.id"
        @click="store.setHand(hand.id)"
      >{{ hand.label }}</button>
    </div>
    <div class="flex items-center justify-between text-xs">
      <p class="text-white/50">Selecione os dedos</p>
      <button class="text-white/70 hover:text-white transition-colors" @click="store.toggleHand()">
        {{ store.wholeHand ? "Desmarcar todos" : "Selecionar todos" }}
      </button>
    </div>
    <div class="grid grid-cols-5 gap-2">
      <div v-for="finger in fingers" :key="finger.id">
        <button
          type="button"
          class="relative w-full h-[4.5rem] rounded flex flex-col items-center justify-center gap-2 transition-colors focus-visible:ring-1 focus-visible:ring-white/50"
          :class="selectionClass(store.isFinger(finger.id))"
          :aria-pressed="store.isFinger(finger.id)"
          :aria-label="finger.label"
          @click="store.toggleFinger(finger.id)"
        >
          <Finger class="w-3 h-5" />
          <span class="text-[0.625rem] leading-3 font-medium">{{ finger.label }}</span>
        </button>
      </div>
    </div>
  </div>
</template>
