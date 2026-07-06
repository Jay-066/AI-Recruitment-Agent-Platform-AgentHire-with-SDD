/** @type {import('tailwindcss').Config} */
module.exports = {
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
        bg: "#07111f",
        panel: "rgba(9, 18, 34, 0.82)",
        panelAlt: "rgba(13, 24, 44, 0.88)",
        line: "rgba(255, 255, 255, 0.08)",
        accent: "#8ee6a8",
        accent2: "#7baaf7",
        danger: "#ff7b7b",
        warn: "#f6d365"
      },
      boxShadow: {
        glow: "0 24px 80px rgba(123, 170, 247, 0.18)",
        soft: "0 18px 50px rgba(0, 0, 0, 0.25)"
      },
      backgroundImage: {
        aurora:
          "radial-gradient(circle at top left, rgba(123,170,247,0.22), transparent 35%), radial-gradient(circle at top right, rgba(142,230,168,0.18), transparent 30%), linear-gradient(180deg, rgba(6, 10, 18, 1), rgba(9, 16, 31, 1))"
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" }
        },
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(16px)" },
          "100%": { opacity: 1, transform: "translateY(0)" }
        }
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        fadeUp: "fadeUp 0.55s ease-out both"
      }
    }
  },
  plugins: []
};
