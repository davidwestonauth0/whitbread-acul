/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        nextBlack: '#00798e',
        nextBlackBackground: '#511e62'
      },
    },
  },
  plugins: [],
};
