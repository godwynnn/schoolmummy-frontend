import withMT from "@material-tailwind/react/utils/withMT";
import flowbite from "flowbite/plugin";

export default withMT({
  darkMode: 'class',
  content: [
    "./components/**/*.{js,jsx,ts,tsx}",
    "./pages/**/*.{js,jsx,ts,tsx}",
    "./layouts/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./node_modules/@material-tailwind/react/components/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@material-tailwind/react/theme/components/**/*.{js,ts,jsx,tsx}",
    "./node_modules/flowbite/**/*.js",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["sans-serif"],
        poppins: ["Poppins"],
      },
      keyframes: {
        typing: {
          "0%": { width: "0%" },
          "100%": { width: "100%" },
        },
        blink: {
          "0%, 100%": { borderColor: "transparent" },
          "50%": { borderColor: "currentColor" },
        },
      },
      animation: {
        typing: "typing var(--duration) steps(var(--steps)) forwards",
        blink: "blink 1s step-end infinite",
      },
    },
  },
plugins: [
  require("@tailwindcss/line-clamp"),
  flowbite,
]});
