import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        lucy: {
          cream: "#FAF7F2",
          warmblack: "#1A1A1A",
          charcoal: "#2D2D2D",
          slate: "#6B6B6B",
          muted: "#9B9B9B",
          border: "#E5E0D8",
          amber: "#D4A853",
          amberLight: "#F5E6C4",
          sage: "#7A8B6F",
          sageLight: "#E8EDE4",
          rose: "#C47C7C",
          roseLight: "#F5E0E0",
        },
      },
      fontFamily: {
        serif: ["Georgia", "Times New Roman", "serif"],
        sans: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
