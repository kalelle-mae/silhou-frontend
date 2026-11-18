/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'deep-plum': '#1E0D1C',
        'dark-burgundy': '#320F30',
        'plum-surface': '#261326',
        'muted-wine': '#3D2537',
        'dusty-berry': '#613053',
        'mauve': '#7C4964',
        'soft-pink': '#F692C8',
        'light-mauve': '#D6B5CB',
        'pale-lavender': '#EADCE7',
      },
    },
  },
  plugins: [],
}
