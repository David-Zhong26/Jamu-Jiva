import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["Inter", "sans-serif"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Primary: Earthy green (muted olive/sage)
        sage: {
          50: "#f5f7f4",
          100: "#e8ede5",
          200: "#d3dccb",
          300: "#b1c2a5",
          400: "#8ba279",
          500: "#6d8560",
          600: "#556a4d",
          700: "#455540",
          800: "#3a4636",
          900: "#323b2e",
        },
        // Secondary: Warm cream/off-white background
        cream: {
          50: "#fefcf9",
          100: "#fef8f2",
          200: "#fceee0",
          300: "#f9e0c7",
          400: "#f4cba3",
          500: "#efb17a",
          600: "#e19652",
          700: "#c77a3a",
          800: "#a66431",
          900: "#88532b",
        },
        // Accent: Soft yellow/muted mustard
        mustard: {
          50: "#fefbf3",
          100: "#fdf6e3",
          200: "#faecc0",
          300: "#f6dc91",
          400: "#f1c860",
          500: "#edb338",
          600: "#d99a1f",
          700: "#b4791a",
          800: "#92601a",
          900: "#775019",
        },
      },
    },
  },
  plugins: [],
};
export default config;
