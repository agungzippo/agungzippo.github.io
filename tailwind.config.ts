import type { Config } from "tailwindcss"
import defaultTheme from "tailwindcss/defaultTheme"

const config = {
  darkMode: "class",
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", ...defaultTheme.fontFamily.sans],
        mono: ["var(--font-space-mono)", ...defaultTheme.fontFamily.mono],
      },
      colors: {
        background: "var(--bg-color)",
        foreground: "var(--text-color)",
        accent: {
          yellow: "var(--accent-yellow)",
          blue: "var(--accent-blue)",
          pink: "var(--accent-pink)",
          cyber: "var(--accent-cyber)",
        },
      },
      boxShadow: {
        neo: "var(--shadow-offset) var(--shadow-offset) 0px var(--text-color)",
        "neo-hover": "calc(var(--shadow-offset) + 4px) calc(var(--shadow-offset) + 4px) 0px var(--text-color)",
      },
      borderWidth: {
        neo: "var(--border-width)",
      },
    },
  },
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config
