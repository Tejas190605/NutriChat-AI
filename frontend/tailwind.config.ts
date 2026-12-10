import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./providers/**/*.{js,ts,jsx,tsx,mdx}",
    "./contexts/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        ivory: "#FAF9F5",
        obsidian: "#0F211B",
        stone: "#EFECE3",
        forest: {
          DEFAULT: "#183E32",
          950: "#0B1713",
          900: "#0F211B",
          800: "#162C24",
          700: "#1E3A30",
        },
        sage: {
          DEFAULT: "#B6D7A8",
          soft: "#EAF3E4",
          muted: "#5F6E56",
        },
        tangerine: {
          DEFAULT: "#D96B27",
          soft: "#F49A55",
        },
        lavender: {
          DEFAULT: "#8F82D1",
          soft: "#B9AFE7",
        },
        lemon: "#F2E6A5",
        charcoal: "#17221D",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        soft: "0 10px 30px -14px rgba(23, 34, 29, 0.10)",
        elevated: "0 18px 45px -18px rgba(24, 62, 50, 0.16)",
        subtle: "0 1px 3px 0 rgba(23, 34, 29, 0.06), 0 1px 2px 0 rgba(23, 34, 29, 0.04)",
      },
    },
  },
  plugins: [],
};

export default config;
