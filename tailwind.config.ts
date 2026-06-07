import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        syne: ["var(--font-syne)", "sans-serif"],
        dm: ["var(--font-dm-sans)", "sans-serif"],
      },
      colors: {
        bg: {
          primary: "var(--bg)",
          secondary: "var(--bg2)",
          tertiary: "var(--bg3)",
        },
        surface: {
          DEFAULT: "var(--surface)",
          2: "var(--surface2)",
        },
        accent: {
          blue: "var(--accent)",
          purple: "var(--accent2)",
          green: "var(--accent3)",
          gold: "var(--gold)",
        },
        border: {
          DEFAULT: "var(--border)",
          2: "var(--border2)",
        },
        text: {
          primary: "var(--text)",
          secondary: "var(--text2)",
          muted: "var(--text3)",
        },
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 3s ease-in-out infinite",
        "fade-in-up": "fadeInUp 0.8s ease both",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        fadeInUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      backgroundImage: {
        "gradient-accent":
          "linear-gradient(135deg, var(--accent), var(--accent2))",
        "gradient-full":
          "linear-gradient(135deg, var(--accent) 0%, var(--accent2) 50%, var(--accent3) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
