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
        brand: {
          DEFAULT: "#0F766E", // Teal green - fresh for real estate
          dark: "#0D5F5A",
          light: "#14B8A6",
        },
        accent: "#E11D48", // soft rose accent for alerts / saved
      },
    },
  },
  plugins: [],
};
export default config;
