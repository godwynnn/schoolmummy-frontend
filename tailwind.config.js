import withMT from "@material-tailwind/react/utils/withMT";
import flowbite from "flowbite/plugin";

export default withMT({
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
    },
  },
  plugins: [require("@tailwindcss/line-clamp", flowbite)],
});
