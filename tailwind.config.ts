// tailwind.config.js
export default {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-roboto-sans)", "sans-serif"], // теперь font-sans = Roboto
        inter: ["var(--font-inter-display)", "sans-serif"], // пример для interDisplay
        sign: ["var(--font-sign-painter)", "sans-serif"],   // пример для signPainter
      },
    },
  },
  plugins: [],
};
