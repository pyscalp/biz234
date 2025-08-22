/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#a16207', // amber-700
        'primary-focus': '#854d0e', // amber-800
        'secondary': '#475569', // slate-600
        'background': '#f5f5f4', // stone-100
        'surface': '#ffffff',
        'text-primary': '#1e293b', // slate-800
        'text-secondary': '#475569', // slate-600
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}