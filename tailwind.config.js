/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          primary: "#0c0c0e",    // pure black
          secondary: "#121215",   // light black
          tertiary: "#1a1a1f",   // dark grey
          elevated: "#222228",   // lighter grey
        },
        text: {
          primary: "#d6d6da",    // light grey
          secondary: "#636370",  // medium grey
          tertiary: "#4a4a56",   // dark grey
          shimmer: "#9e9eaa",    // shimmer grey
        },
        accent: {
          DEFAULT: "#f59e0b",    // amber/gold (use sparingly)
          hover: "#fbbf24",      // lighter amber on hover
          subtle: "rgba(245, 158, 11, 0.08)",
        },
        border: {
          DEFAULT: "#1e1e24",
          subtle: "rgba(255, 255, 255, 0.03)",
          hover: "#2c2c34",
        },
        status: {
          error: "#f87171",
          success: "#4ade80",
          warning: "#f59e0b",
        },
      },
      fontFamily: {
        satoshi: ['Satoshi', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        sm: "0 1px 3px rgba(0, 0, 0, 0.35)",
        md: "0 2px 10px rgba(0, 0, 0, 0.4)",
        lg: "0 4px 20px rgba(0, 0, 0, 0.5)",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      transitionDuration: {
        fast: "150ms",
        normal: "200ms",
      },
      animation: {
        pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { opacity: "0.2" },
          "50%": { opacity: "1" },
          "100%": { opacity: "0.2" },
        },
      },
    },
  },
  plugins: [],
}
