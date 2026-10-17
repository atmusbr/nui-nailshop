export default {
  content: ["./index.html", "./src/**/*.{vue,js}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Manrope",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
          '"Apple Color Emoji"',
          '"Segoe UI Emoji"',
          '"Segoe UI Symbol"',
          '"Noto Color Emoji"',
        ],
      },
      colors: {
        main: "rgb(var(--main))",
        mainText: "rgb(var(--mainText))",
        mainHover: "rgb(var(--mainHover))",
        from: "rgb(var(--from))",
        to: "rgb(var(--to))",
        "accept-background": "rgb(var(--accept-background))",
        "accept-background-hover": "rgb(var(--accept-backgroundHover))",
        "accept-letter": "rgb(var(--accept-letter))",
        "reject-background": "rgb(var(--reject-background))",
        "reject-background-hover": "rgb(var(--reject-backgroundHover))",
        "reject-letter": "rgb(var(--reject-letter))",
      },
      backgroundImage: {
        default:
          "linear-gradient(to right,rgb(var(--from) / var(--tw-bg-opacity, .9)),rgb(var(--to) / 0) 60%),linear-gradient(to right,rgb(var(--from) / var(--tw-bg-opacity, .9)),rgb(var(--to) / 0) 60%),linear-gradient(to right,rgb(var(--from) / .25),rgb(var(--to) / 0) 60%)",
        "shadow-circle":
          "radial-gradient(circle,rgb(var(--main)),rgb(var(--main) / 0) 75%)",
        "shadow-circle-grayscale":
          "radial-gradient(circle,#c8c8c8,#c8c8c800 75%)",
      },
      ringWidth: { 1: "0.0625rem" },
    },
  },
  plugins: [
    ({ addUtilities }) =>
      addUtilities({
        ".scrollbar-hide": { "scrollbar-width": "none" },
        ".scrollbar-hide::-webkit-scrollbar": { display: "none" },
      }),
  ],
};
