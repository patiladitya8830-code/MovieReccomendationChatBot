/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        background: '#08080a',
        surface: '#121216',
        surfaceHover: '#1c1c22',
        primary: '#E50914', // Cinematic Red
        primaryHover: '#B80710',
      }
    }
  },
  plugins: [],
};
