import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        takraw: {
          black: "#080808",
          card: "#171717",
          gold: "#D4AF37",
          red: "#E50914",
        },
      },
    },
  },
  plugins: [],
};
export default config;
