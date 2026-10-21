/** @type {import('tailwindcss').Config} */

// Theme-aware colors resolve to CSS variables defined per theme in app/globals.css,
// so utilities like `text-fg/60` or `bg-bg/70` adapt to light and dark mode.
const themed = (variable) => `rgb(var(${variable}) / <alpha-value>)`;

module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./features/**/*.{js,jsx}",
    "./hooks/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
    "./store/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: themed("--bg"),
        fg: themed("--fg"),
        panel: themed("--panel"),
        accent: "#8ee6a8",
        accent2: "#7baaf7",
        danger: "#ff7b7b",
        warn: "#f6d365"
      },
      boxShadow: {
        glow: "var(--shadow-glow)",
        soft: "var(--shadow-soft)",
        lift: "var(--shadow-lift)"
      },
      backgroundImage: {
        aurora: "var(--aurora)"
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        spring: "cubic-bezier(0.34, 1.36, 0.64, 1)"
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" }
        },
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(16px)" },
          "100%": { opacity: 1, transform: "translateY(0)" }
        },
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 }
        },
        iconTurn: {
          "0%": { transform: "rotate(0deg) scale(1)" },
          "45%": { transform: "rotate(220deg) scale(1.25)" },
          "100%": { transform: "rotate(360deg) scale(1)" }
        }
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        fadeUp: "fadeUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) both",
        fadeIn: "fadeIn 0.3s ease-out both",
        iconTurn: "iconTurn 0.8s cubic-bezier(0.34, 1.36, 0.64, 1)"
      }
    }
  },
  plugins: []
};
