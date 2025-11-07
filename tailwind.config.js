/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        nextBlack: '#00798e',
        nextBlackBackground: '#9f78a3'
      },
    },
  },
  plugins: [],
};
