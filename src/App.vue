<script setup>
import { onMounted } from "vue";
import { useSettings } from "@stores/settings";
import { theme } from "@stores/theme";
import registerTheme from "@utils/registerTheme";
import { useNuiEvent } from "@composables/useNuiEvent";
import CategoryButton from "@components/CategoryButton.vue";
import Catalog from "@components/Catalog.vue";
import Fingers from "@components/Fingers.vue";
import Scribble from "@icons/Scribble.vue";

const store = useSettings();
useNuiEvent("Open", (payload) => store.open(payload?.Nails));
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
  <div class="size-full flex items-center justify-center">
    <Transition name="fade">
      <div
        v-if="store.display"
        class="absolute z-0 top-0 left-0 size-full bg-default pointer-events-none"
      >
        <div class="opacity-50">
          <Scribble
            class="absolute -top-[25rem] -left-[17.5rem] w-[50rem] h-[50rem] opacity-5"
            :class="theme.grayscale ? 'text-white' : 'text-main'"
          />
          <div
            class="absolute -top-[34.5rem] -left-[30rem] w-[60rem] h-[60rem] opacity-40"
            :class="theme.grayscale ? 'bg-shadow-circle-grayscale' : 'bg-shadow-circle'"
          />
          <Scribble
            class="absolute -top-[29.5rem] -left-[25rem] w-[50rem] h-[50rem]"
            :class="theme.grayscale ? 'text-white opacity-50' : 'text-main'"
          />
          <div
            class="absolute -top-[17.5rem] -left-[15.5rem] w-[60rem] h-[60rem] opacity-20"
            :class="theme.grayscale ? 'bg-shadow-circle-grayscale' : 'bg-shadow-circle'"
          />
        </div>
      </div>
    </Transition>

    <Transition name="fade-left">
      <div
        v-if="store.display"
        class="absolute z-10 top-1/2 -translate-y-1/2 left-16 w-96 py-12 h-full flex flex-col justify-center gap-6 overflow-hidden"
      >
        <Fingers />
        <div class="flex min-h-0 h-[24rem] gap-4">
          <nav class="flex flex-col gap-6 shrink-0 pt-12" aria-label="Categorias">
            <CategoryButton
              v-for="category in [
                { id: 'length', title: 'Comprimento', icon: 'length' },
                { id: 'color', title: 'Cor', icon: 'color' },
                { id: 'pattern', title: 'Estampa', icon: 'nail' },
              ]"
              :key="category.id"
              :icon="category.icon"
              :label="category.title"
              :active="store.category === category.id"
              @click="store.setCategory(category.id)"
            />
          </nav>

          <div class="min-h-0 min-w-0 flex-1 overflow-hidden">
            <Catalog />
          </div>
        </div>

        <div class="flex shrink-0 flex-col gap-6">
          <button
            :class="[
              'flex h-14 shrink-0 items-center justify-center rounded bg-from/40 font-medium tracking-widest transition-colors',
              [
                theme.grayscale
                  ? 'text-white hover:bg-white hover:text-black'
                  : 'hover:bg-main hover:text-mainText',
              ],
            ]"
            @click="store.clean"
          >
            Limpar dedos selecionados
          </button>

          <div class="flex h-14 shrink-0 items-stretch gap-6">
            <button
              class="flex flex-1 items-center justify-center rounded font-medium tracking-widest text-reject-letter bg-reject-background transition-colors hover:bg-reject-background-hover"
              @click="store.close(false)"
            >
              Cancelar
            </button>
            <button
              class="flex flex-1 items-center justify-center rounded font-medium tracking-widest text-accept-letter bg-accept-background transition-colors hover:bg-accept-background-hover"
              @click="store.close(true)"
            >
              Salvar
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>
