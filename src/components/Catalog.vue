<script setup>
import { computed } from "vue";
import { useNailshop } from "@stores/nailshop";
import { theme } from "@stores/theme";
import NailLength from "@icons/NailLength.vue";

const store = useNailshop();
const lengths = [
  { id: "small", label: "Unhas curtas", width: 70 },
  { id: "med", label: "Unhas médias", width: 80 },
  { id: "long", label: "Unhas longas", width: 90 },
  { id: "small_french", label: "Francesinha curta", width: 70 },
];
const patterns = [
  "diamond",
  "diashape",
  "empty",
  "line",
  "nude",
  "square",
  "zigzag",
  "zigzag2",
  "bow",
  "heart",
  "star",
].map((id, index) => ({ id, label: `Estampa #${index + 1}` }));
const colors = [
  { id: 0, label: "Pacific", hex: "#ffffff" },
  { id: 1, label: "Solaris", hex: "#ffd000" },
  { id: 2, label: "Amberflare", hex: "#ff9100" },
  { id: 3, label: "Crimsonflare", hex: "#ff033e" },
  { id: 4, label: "Bloodline", hex: "#d40032" },
  { id: 5, label: "Lemonburst", hex: "#f6ff00" },
  { id: 6, label: "Citrine", hex: "#e5ff00" },
  { id: 7, label: "Sunbeam", hex: "#f4fc4e" },
  { id: 8, label: "Mintshore", hex: "#c2eb7c" },
  { id: 9, label: "Meadow", hex: "#abd16b" },
  { id: 10, label: "Cloverfield", hex: "#abd16b" },
  { id: 11, label: "Springwave", hex: "#62e391" },
  { id: 12, label: "Neongreen", hex: "#52fa55" },
  { id: 13, label: "Freshleaf", hex: "#4ccf4f" },
  { id: 14, label: "Verdant", hex: "#3cb03e" },
  { id: 15, label: "Everforest", hex: "#288029" },
  { id: 16, label: "Skydrift", hex: "#5cdcff" },
  { id: 17, label: "Frostmist", hex: "#bafeff" },
  { id: 18, label: "Iceflare", hex: "#69fcff" },
  { id: 19, label: "Aquasurge", hex: "#00f2ff" },
  { id: 20, label: "Aquaflow", hex: "#00f2ff" },
  { id: 21, label: "Bluecore", hex: "#00aeff" },
  { id: 22, label: "Nebula", hex: "#4800ff" },
  { id: 23, label: "Voidbeam", hex: "#5d00ff" },
  { id: 24, label: "Ultraviolet", hex: "#8400ff" },
  { id: 25, label: "Amethyst", hex: "#9000ff" },
  { id: 26, label: "Lavendersky", hex: "#ec99ff" },
  { id: 27, label: "Magentacore", hex: "#d000ff" },
  { id: 28, label: "Bloomflare", hex: "#e600ff" },
  { id: 30, label: "Violetburst", hex: "#bb00ff" },
  { id: 31, label: "Honeylight", hex: "#ffef78" },
  { id: 32, label: "Butterglow", hex: "#fff18a" },
  { id: 33, label: "Goldencrest", hex: "#ffe100" },
  { id: 34, label: "Firetrail", hex: "#ff6600" },
  { id: 35, label: "Amberglow", hex: "#fc9003" },
  { id: 36, label: "Emberroot", hex: "#982f31" },
  { id: 37, label: "Crimsonbrand", hex: "#b62328" },
  { id: 38, label: "Bloodspark", hex: "#991e2f" },
  { id: 39, label: "Scarletforge", hex: "#ac283a" },
  { id: 40, label: "Violetcrest", hex: "#ae65c4" },
  { id: 41, label: "Dustwhisper", hex: "#997a58" },
  { id: 42, label: "Oakburn", hex: "#836540" },
  { id: 43, label: "Emberwood", hex: "#7c5734" },
  { id: 44, label: "Timberfall", hex: "#684127" },
  { id: 45, label: "Shadowbark", hex: "#3f2e23" },
  { id: 46, label: "Silverveil", hex: "#c3c1c0" },
  { id: 47, label: "Fogsteel", hex: "#b8b7b5" },
  { id: 48, label: "Ashgleam", hex: "#aaa7a9" },
  { id: 49, label: "Greyward", hex: "#9e9e9e" },
  { id: 50, label: "Mistiron", hex: "#939496" },
  { id: 51, label: "Duskslate", hex: "#888688" },
  { id: 52, label: "Ironshade", hex: "#676769" },
  { id: 53, label: "Charcoaldusk", hex: "#4f4d4f" },
  { id: 54, label: "Nightash", hex: "#25282b" },
  { id: 55, label: "Obsidiancore", hex: "#0e0e0d" },
];
const categories = [
  { id: "length", title: "Comprimento", icon: "length" },
  { id: "color", title: "Color", icon: "color" },
  { id: "pattern", title: "Pattern", icon: "nail" },
];
const options = computed(() =>
  store.category === "length"
    ? lengths
    : store.category === "color"
      ? colors
      : patterns,
);
const title = computed(
  () => categories.find((item) => item.id === store.category)?.title ?? "",
);
const activeLabel = computed(() => {
  const key =
    store.category === "length"
      ? "Length"
      : store.category === "color"
        ? "Color"
        : "Pattern";
  const value = store.items[0]?.[key];
  return store.items.length && store.items.every((item) => item[key] === value)
    ? options.value.find((item) => item.id === value)?.label
    : null;
});
const buttonClass = (id) => {
  const key =
    store.category === "length"
      ? "Length"
      : store.category === "color"
        ? "Color"
        : "Pattern";
  const active = store.isActive(key, id);
  return theme.value.grayscale
    ? active
      ? "bg-white/25 text-white"
      : "bg-white/[0.03] text-white/70 hover:bg-white/10 hover:text-white"
    : active
      ? "bg-main/30 text-main"
      : "bg-white/[0.03] text-white/70 hover:bg-main/10 hover:text-main";
};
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
          Catálogo
        </p>
        <h1 class="text-xl font-extrabold tracking-wide">{{ title }}</h1>
      </div>
      <p class="shrink-0 text-xs text-white/40 truncate max-w-[10rem]">
        {{ activeLabel ?? `${options.length} opções` }}
      </p>
    </div>
    <div class="flex-1 overflow-y-auto overflow-x-hidden scrollbar-hide">
      <div
        v-if="store.category === 'length'"
        class="grid grid-cols-2 auto-rows-min gap-3"
      >
        <button
          v-for="item in options"
          :key="item.id"
          type="button"
          class="flex flex-col items-center justify-center gap-3 aspect-[1.3] rounded-xl"
          :class="buttonClass(item.id)"
          @click="store.pick('Length', item.id)"
        >
          <NailLength :width="item.width" /><span
            class="text-xs font-bold tracking-wide"
            >{{ item.label }}</span
          >
        </button>
      </div>
      <div
        v-else-if="store.category === 'color'"
        class="grid grid-cols-5 auto-rows-min gap-3"
      >
        <button
          v-for="item in options"
          :key="item.id"
          type="button"
          class="flex items-center justify-center aspect-square rounded-xl"
          :class="buttonClass(item.id)"
          :title="item.label"
          @click="store.pick('Color', item.id)"
        >
          <span
            class="w-4 h-6 rounded-t-full rounded-b-md"
            :style="{ backgroundColor: item.hex }"
          />
        </button>
      </div>
      <div v-else class="grid grid-cols-4 auto-rows-min gap-3">
        <button
          v-for="(item, index) in options"
          :key="item.id"
          type="button"
          class="relative flex items-center justify-center aspect-square rounded-xl"
          :class="buttonClass(item.id)"
          :title="item.label"
          @click="store.pick('Pattern', item.id)"
        >
          <img
            :src="`./images/${item.id}.svg`"
            :alt="item.label"
            class="w-6 h-9 object-contain"
            draggable="false"
          /><span class="absolute top-1.5 left-2 text-[0.6rem] font-bold">{{
            String(index + 1).padStart(2, "0")
          }}</span>
        </button>
      </div>
    </div>
  </div>
</template>
