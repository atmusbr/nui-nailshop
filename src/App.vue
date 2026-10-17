<script setup>
import { onMounted } from "vue";
import { useSettings } from "@stores/settings";
import { theme } from "@stores/theme";
import registerTheme from "@utils/registerTheme";
import { useNuiEvent } from "@composables/useNuiEvent";
import CategoryButton from "@components/CategoryButton.vue";
import Catalog from "@components/Catalog.vue";
import Fingers from "@components/Fingers.vue";
import Hand from "@icons/Hand.vue";
import Trash from "@icons/Trash.vue";
import Close from "@icons/Close.vue";
import Check from "@icons/Check.vue";
import Scribble from "@icons/Scribble.vue";

const store = useSettings();
useNuiEvent("Open", () => store.open());
useNuiEvent("Close", () => store.reset());
onMounted(() =>
  registerTheme({
    main: { rgb: true, fromTo: true, grayscaleCheck: true, default: "#5865f2" },
    mainText: { rgb: true, default: "#ffffff" },
    "accept-background": { rgb: true, hover: true, default: "#3fa466" },
    "accept-letter": { rgb: true, default: "#ffffff" },
    "reject-background": { rgb: true, hover: true, default: "#ad4443" },
    "reject-letter": { rgb: true, default: "#ffffff" },
  }),
);
</script>
<template>
  <div v-if="store.display" class="flex items-center h-full p-16 bg-default">
    <div
      class="absolute top-0 left-0 w-full h-full z-0 opacity-50 pointer-events-none"
    >
      <Scribble
        class="absolute -top-[25rem] -left-[17.5rem] w-[50rem] h-[50rem] opacity-5"
        :class="theme.grayscale ? 'text-white' : 'text-main'"
      />
      <div
        class="absolute -top-[34.5rem] -left-[30rem] w-[60rem] h-[60rem] opacity-40"
        :class="
          theme.grayscale ? 'bg-shadow-circle-grayscale' : 'bg-shadow-circle'
        "
      />
      <Scribble
        class="absolute -top-[29.5rem] -left-[25rem] w-[50rem] h-[50rem]"
        :class="theme.grayscale ? 'text-white opacity-50' : 'text-main'"
      />
      <div
        class="absolute -top-[17.5rem] -left-[15.5rem] w-[60rem] h-[60rem] opacity-20"
        :class="
          theme.grayscale ? 'bg-shadow-circle-grayscale' : 'bg-shadow-circle'
        "
      />
    </div>
    <div class="relative z-10 flex flex-col gap-5">
      <div class="flex items-center gap-3">
        <div
          class="size-12 min-w-12 rounded-xl flex items-center justify-center"
          :class="theme.grayscale ? 'bg-white/10' : 'bg-main/15'"
        >
          <Hand
            class="w-4 h-6"
            :class="theme.grayscale ? 'text-white' : 'text-main'"
          />
        </div>
        <div class="leading-tight">
          <p
            class="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/40"
          >
            Estúdio de Unhas
          </p>
          <p class="text-lg font-extrabold tracking-wide">Nail Studio</p>
        </div>
      </div>
      <div class="flex items-stretch gap-5">
        <nav class="flex flex-col gap-2">
          <CategoryButton
            v-for="category in [
              { id: 'length', title: 'Comprimento', icon: 'length' },
              { id: 'color', title: 'Color', icon: 'color' },
              { id: 'pattern', title: 'Pattern', icon: 'nail' },
            ]"
            :key="category.id"
            :icon="category.icon"
            :label="category.title"
            :active="store.category === category.id"
            @click="store.setCategory(category.id)"
          />
        </nav>
        <div
          class="w-[24rem] h-[32rem] rounded-2xl bg-black/15 p-5 overflow-hidden"
        >
          <Catalog />
        </div>
        <div
          class="w-[18rem] h-[32rem] rounded-2xl bg-black/15 p-5 overflow-hidden"
        >
          <Fingers />
        </div>
      </div>
      <div class="flex items-stretch gap-3">
        <button
          class="flex-1 flex items-center justify-center gap-2 h-12 rounded-xl font-semibold text-sm tracking-wide bg-white/5"
          :class="
            theme.grayscale
              ? 'text-white hover:bg-white hover:text-black'
              : 'text-white/70 hover:bg-main hover:text-mainText'
          "
          @click="store.clean"
        >
          <Trash class="size-4" />Tirar as unhas dos dedos selecionados
        </button>
      </div>
      <div class="flex items-stretch gap-3 h-14">
        <button
          class="flex-1 flex items-center justify-center gap-2 rounded-xl font-semibold text-sm tracking-wide text-reject-letter bg-reject-background hover:bg-reject-background-hover"
          @click="store.close(false)"
        >
          <Close class="size-4" />Cancelar
        </button>
        <button
          class="flex-1 flex items-center justify-center gap-2 rounded-xl font-semibold text-sm tracking-wide text-accept-letter bg-accept-background hover:bg-accept-background-hover"
          @click="store.close(true)"
        >
          <Check class="size-4" />Salvar
        </button>
      </div>
    </div>
  </div>
</template>
