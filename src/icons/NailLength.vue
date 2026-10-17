<script setup>
const props = defineProps({ width: { type: Number, default: 70 } });
</script>

<template>
  <svg
    :viewBox="`0 0 ${props.width} 26`"
    :style="{ width: `${props.width / 16}rem`, height: '1.625rem' }"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      :d="`M61.42 22.1C59.15 24.51 55.99 26 52.5 26H10C4.48 26 0 21.52 0 16V10C0 4.48 4.48 0 10 0H52.5C55.99 0 59.15 1.5 61.42 3.9H47.08L46.44 5.5C45.48 7.9 45 10.42 45 12.99C45 15.58 45.48 18.1 46.44 20.5L47.08 22.1H61.42ZM${props.width - 2.59} 6.5C${props.width + 0.86} 10.09 ${props.width + 0.86} 15.91 ${props.width - 2.59} 19.5H48.75C47.15 15.49 47.02 10.83 48.75 6.5H${props.width - 2.59}Z`"
    />
  </svg>
</template>
