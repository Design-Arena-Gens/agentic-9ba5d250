import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx,mdx}", "./lib/**/*.{ts,tsx}", "./pages/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f5f4ff",
          100: "#ebeaff",
          200: "#d7d5ff",
          300: "#b4b0ff",
          400: "#8e84ff",
          500: "#6a57ff",
          600: "#5039df",
          700: "#3929b2",
          800: "#261e80",
          900: "#15124d"
        },
        secondary: "#26c6da"
      },
      fontFamily: {
        display: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"]
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease-out both"
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      }
    }
  },
  plugins: [],
};

export default config;
