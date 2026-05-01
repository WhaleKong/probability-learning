import typography from "@tailwindcss/typography";
import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}", "./src/content/**/*.mdx"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        ink: {
          950: "#101116",
          900: "#171922",
          800: "#242633",
        },
        signal: {
          500: "#17a398",
          600: "#12867d",
        },
        amberline: {
          400: "#f2b84b",
          500: "#dd9f28",
        },
      },
    },
  },
  plugins: [typography],
} satisfies Config;
