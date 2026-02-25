/** @type {import('tailwindcss').Config} */
const config = {
  plugins: {
    "@tailwindcss/postcss": {
      darkMode: ["class", "media", "selector"],
    },
  },
};

export default config;
