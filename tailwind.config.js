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
        "color-text-color": "#35261B",
        "color-rounde-color": "#FAABAF",
        "color-placeholder": "#828282",
        "color-select": "#FAABAF7A",
        "color-hover": "#F3E2E3",
        "color-icons": "bg:#FDD7D9",
        "color-price-bg": "#FDD19C",
        "color-border":"#808080B2"
      },
    },
  },
  plugins: [],
};
