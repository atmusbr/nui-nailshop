import { defineStore } from "pinia";
import fetchNui from "@utils/fetchNui";

const hands = {
  left: { 1: 45, 2: 50, 3: 54, 4: 57, 5: 60 },
  right: { 1: 74, 2: 79, 3: 83, 4: 86, 5: 89 },
};

const fingers = [
  { id: 1, label: "Polegar" },
  { id: 2, label: "Indicador" },
  { id: 3, label: "Médio" },
  { id: 4, label: "Anelar" },
  { id: 5, label: "Mindinho" },
];

export { hands, fingers };

const notify = (Message, Color = "amarelo") =>
  fetchNui("Notify", { Message, Color }).catch(() => {});

export const useSettings = defineStore("settings", {
  state: () => ({
    display: false,
    category: "length",
    hand: "left",
    selected: {},
  }),
  getters: {
    items: (state) => Object.values(state.selected),
    boneOf: (state) => (finger) => hands[state.hand][finger],
    isFinger() {
      return (finger) => Boolean(this.selected[this.boneOf(finger)]);
    },
    wholeHand() {
      return fingers.every((finger) => this.isFinger(finger.id));
    },
    isActive() {
      return (key, value) =>
        this.items.length > 0 &&
        this.items.every((item) => item[key] === value);
    },
  },
  actions: {
    open(nails = {}) {
      this.$reset();
      this.selected = Object.fromEntries(
        Object.entries(nails ?? {}).map(([bone, nail]) => [bone, { ...nail }]),
      );
      this.display = true;
    },
    reset() {
      this.$reset();
    },
    setCategory(value) {
      this.category = value;
    },
    setHand(value) {
      this.hand = value;
    },
    select(bone) {
      const first = this.items[0];
      this.selected[bone] = {
        Bone: bone,
        Length: first?.Length ?? null,
        Pattern: first?.Pattern ?? null,
        Color: first?.Color ?? null,
      };
    },
    toggleFinger(finger) {
      const bone = this.boneOf(finger);
      if (bone)
        this.selected[bone] ? delete this.selected[bone] : this.select(bone);
    },
    toggleHand() {
      const all = this.wholeHand;
      fingers.forEach(({ id }) => {
        const bone = this.boneOf(id);
        all
          ? delete this.selected[bone]
          : this.selected[bone] || this.select(bone);
      });
    },
    pick(key, value) {
      if (!this.items.length) return notify("Selecione um dedo primeiro.");
      if (key !== "Length" && !this.items[0].Length)
        return notify("Escolha um comprimento primeiro.");
      if (
        key === "Pattern" &&
        this.items[0].Length !== "small_french" &&
        this.items[0].Color === null
      )
        return notify("Escolha uma cor primeiro.");
      this.items.forEach((item) => (item[key] = value));
      this.apply();
    },
    apply() {
      const valid = this.items.every(
        (item) =>
          item.Length === "small_french" ||
          (item.Length && item.Color !== null && item.Pattern),
      );
      if (this.items.length && valid)
        fetchNui("Apply", { Nails: this.items }).catch(() => {});
    },
    remove(finger) {
      const bone = this.boneOf(finger);
      if (bone) {
        delete this.selected[bone];
        fetchNui("Remove", { Bone: bone }).catch(() => {});
      }
    },
    clean() {
      if (!this.items.length) return notify("Selecione um dedo primeiro.");
      this.items.forEach((item) =>
        fetchNui("Remove", { Bone: item.Bone }).catch(() => {}),
      );
      this.selected = {};
    },
    close(save) {
      this.$reset();
      fetchNui("Close", { Save: save }).catch(() => {});
    },
  },
});
