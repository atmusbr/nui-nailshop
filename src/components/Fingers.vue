<script setup>
import { useSettings, fingers } from "@stores/settings";
import Finger from "@icons/Finger.vue";
import Check from "@icons/Check.vue";
import Trash from "@icons/Trash.vue";
import { theme } from "@stores/theme";
const store = useSettings();
</script>
<template>
  <div class="h-full flex flex-col gap-4">
    <div
      class="flex items-end justify-between gap-3 pb-3 border-b border-white/5"
    >
      <div>
        <p
          class="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40"
        >
          Seleção
        </p>
        <h1 class="text-xl font-extrabold tracking-wide">Dedos</h1>
      </div>
      <button
        type="button"
        class="shrink-0 text-xs font-semibold"
        :class="
          store.wholeHand ? 'text-white' : 'text-white/40 hover:text-white'
        "
        @click="store.toggleHand()"
      >
        {{ store.wholeHand ? "Desmarcar mão" : "Mão inteira" }}
      </button>
    </div>
    <div class="grid grid-cols-2 gap-2">
      <button
        v-for="hand in [
          { id: 'left', label: 'Mão esquerda' },
          { id: 'right', label: 'Mão direita' },
        ]"
        :key="hand.id"
        type="button"
        class="h-10 rounded-xl text-xs font-bold tracking-wide"
        :class="
          store.hand === hand.id
            ? theme.grayscale
              ? 'bg-white text-black'
              : 'bg-main text-mainText'
            : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
        "
        @click="store.setHand(hand.id)"
      >
        {{ hand.label }}
      </button>
    </div>
    <div class="flex flex-col gap-2">
      <div
        v-for="finger in fingers"
        :key="finger.id"
        class="flex items-center gap-2"
      >
        <button
          type="button"
          class="flex items-center justify-between flex-1 h-11 px-3 rounded-xl"
          :class="
            store.isFinger(finger.id)
              ? theme.grayscale
                ? 'bg-white/25 text-white'
                : 'bg-main/30 text-main'
              : 'bg-white/[0.03] text-white/70 hover:bg-white/10 hover:text-white'
          "
          @click="store.toggleFinger(finger.id)"
        >
          <span class="flex items-center gap-3"
            ><Finger class="w-2.5 h-4" /><span class="text-sm font-semibold">{{
              finger.label
            }}</span></span
          ><Check v-if="store.isFinger(finger.id)" class="size-4" /></button
        ><button
          type="button"
          class="flex items-center justify-center size-11 min-w-11 rounded-xl bg-white/5 text-white/40 hover:bg-reject-background hover:text-reject-letter"
          title="Tirar a unha deste dedo"
          @click="store.remove(finger.id)"
        >
          <Trash class="size-4" />
        </button>
      </div>
    </div>
  </div>
</template>
