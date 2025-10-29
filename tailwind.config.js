/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--color-primario)',
        secondary: 'var(--color-secundario)',
      },
    },
  },
  plugins: [],
}
