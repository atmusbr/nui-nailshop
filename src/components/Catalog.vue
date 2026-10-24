<script setup>
import { computed } from "vue";
import { useSettings } from "@stores/settings";
import { theme } from "@stores/theme";
import Check from "@icons/Check.vue";
import NailLength from "@icons/NailLength.vue";

const store = useSettings();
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
  { id: "color", title: "Cor", icon: "color" },
  { id: "pattern", title: "Estampa", icon: "nail" },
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
const optionKey = computed(() => ({ length: "Length", color: "Color", pattern: "Pattern" })[store.category]);
const activeIndex = computed(() => options.value.findIndex((item) => store.isActive(optionKey.value, item.id)));
const move = (direction) => {
  const index = activeIndex.value < 0
    ? direction > 0 ? 0 : options.value.length - 1
    : Math.max(0, Math.min(options.value.length - 1, activeIndex.value + direction));
  store.pick(optionKey.value, options.value[index].id);
};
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
      ? "bg-white text-black"
      : "bg-from/40 text-white/70 hover:bg-white hover:text-black"
    : active
      ? "bg-main text-mainText"
      : "bg-from/40 text-white/70 hover:bg-main hover:text-mainText";
};
</script>
<template>
  <div class="h-full min-h-0 flex flex-col gap-4">
    <div
      class="flex h-8 shrink-0 items-center justify-between gap-3"
    >
      <div>
        <h2 class="text-xl leading-8 font-extrabold">{{ title }}</h2>
      </div>
      <p class="shrink-0 text-xs text-white/40 tabular-nums">
        {{ activeIndex < 0 ? "—" : activeIndex + 1 }} / {{ options.length }}
      </p>
    </div>
    <div :key="store.category" class="min-h-0 flex-1 overflow-y-auto overflow-x-hidden scrollbar-hide">
      <div v-if="store.category === 'length'" class="flex flex-col gap-2">
        <button
          v-for="item in lengths"
          :key="item.id"
          type="button"
          class="flex h-16 w-full items-center justify-between gap-3 rounded px-4 transition-colors focus-visible:ring-1 focus-visible:ring-white/50"
          :class="buttonClass(item.id)"
          :aria-pressed="store.isActive('Length', item.id)"
          @click="store.pick('Length', item.id)"
        >
          <span class="text-xs font-medium">{{ item.label }}</span>
          <span class="flex w-[5.625rem] shrink-0 justify-start">
            <NailLength :width="item.width" class="shrink-0 opacity-70" />
          </span>
        </button>
      </div>
      <div
        v-else-if="store.category === 'color'"
        class="grid grid-cols-8 auto-rows-min gap-2 p-1"
      >
        <button
          v-for="item in options"
          :key="item.id"
          type="button"
          class="relative flex items-center justify-center aspect-square rounded ring-1 transition duration-150 focus-visible:ring-2 focus-visible:ring-white"
          :class="store.isActive('Color', item.id) ? 'ring-white ring-2' : 'ring-white/20 hover:ring-white/70'"
          :style="{ backgroundColor: item.hex }"
          :title="item.label"
          :aria-label="item.label"
          :aria-pressed="store.isActive('Color', item.id)"
          @click="store.pick('Color', item.id)"
        >
          <Check v-if="store.isActive('Color', item.id)" class="size-4 text-white mix-blend-difference" />
        </button>
      </div>
      <div v-else class="grid grid-cols-4 auto-rows-min gap-2 p-1">
        <button
          v-for="(item, index) in options"
          :key="item.id"
          type="button"
          class="relative flex items-center justify-center aspect-square rounded transition-colors duration-150 focus-visible:ring-1 focus-visible:ring-white/50"
          :class="buttonClass(item.id)"
          :title="item.label"
          :aria-label="item.label"
          :aria-pressed="store.isActive('Pattern', item.id)"
          @click="store.pick('Pattern', item.id)"
        >
          <img
            :src="`./images/${item.id}.svg`"
            :alt="item.label"
            class="w-5 h-8 object-contain brightness-0"
            :class="theme.grayscale && store.isActive('Pattern', item.id) ? '' : 'invert'"
            draggable="false"
          /><span class="absolute top-1.5 left-2 text-[0.55rem] font-medium opacity-50 tabular-nums">{{
            String(index + 1).padStart(2, "0")
          }}</span>
        </button>
      </div>
    </div>
  </div>
</template>
