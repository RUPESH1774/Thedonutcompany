/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ["Fraiche", "sans-serif"],
        subheading: ["Quicksand", "sans-serif"],
        instagram: ["Hanken Grotesk", "sans-serif"],
        hankrnd: ["HankRnd", "sans-serif"],
      },
      colors: {
        "heading-color": "#35261B",
        "body-color": "#FBF3EB",
        "button-color": "#00B2DA",
        "button-colors": "#FF6567",
        "color-bg-color": "#FAEBDF",
        "color-center-color": "#EF98C1",
      },
    },
  },
  plugins: [],
};
