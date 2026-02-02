import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Earthy/herbal accent colors
        sage: {
          50: "#f6f7f6",
          100: "#e3e7e3",
          200: "#c7d0c7",
          300: "#a3b0a3",
          400: "#7d8d7d",
          500: "#627162",
          600: "#4d5a4d",
          700: "#404a40",
          800: "#363e36",
          900: "#2f352f",
        },
        earth: {
          50: "#faf8f5",
          100: "#f4f0e8",
          200: "#e8dfd0",
          300: "#d9c9b0",
          400: "#c8ae8a",
          500: "#b8966a",
          600: "#a8825a",
          700: "#8b6a4c",
          800: "#735742",
          900: "#5f4a3a",
        },
      },
    },
  },
  plugins: [],
};
export default config;
